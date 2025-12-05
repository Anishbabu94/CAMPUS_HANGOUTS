const express = require('express');
const jsonServer = require('json-server');
const path = require('path');

const app = express();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

// Enable CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PATCH, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

app.use(express.json());
app.use(middlewares);

// GET /users/:userId/rsvps - Get user's RSVPs
app.get('/users/:userId/rsvps', (req, res) => {
  const { userId } = req.params;
  const db = router.db;
  
  const rsvps = db.get('rsvps')
    .filter({ userId })
    .value();
  
  // Join with events data
  const rsvpsWithEvents = rsvps.map(rsvp => {
    const event = db.get('events').find({ id: rsvp.eventId }).value();
    return {
      ...rsvp,
      event: event || null,
    };
  });
  
  res.json(rsvpsWithEvents);
});

// GET /events with search support
app.get('/events', (req, res, next) => {
  const { search } = req.query;
  const db = router.db;
  
  if (search) {
    const searchLower = search.toLowerCase();
    const allEvents = db.get('events').value();
    const filtered = allEvents.filter(event => 
      event.title?.toLowerCase().includes(searchLower) ||
      event.description?.toLowerCase().includes(searchLower) ||
      event.location?.toLowerCase().includes(searchLower) ||
      event.tags?.some(tag => tag.toLowerCase().includes(searchLower))
    );
    return res.json(filtered);
  }
  
  next();
});

// POST /rsvps - Create or update RSVP
app.post('/rsvps', (req, res) => {
  const { eventId, userId, status } = req.body;

  const db = router.db;
  const event = db.get('events').find({ id: eventId }).value();

  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }

  // Check if event is full when trying to RSVP "yes"
  if (status === 'yes' && event.seatsRemaining <= 0) {
    return res.status(409).json({
      error: 'Event is full',
      message: 'This event is full. Would you like to join the waitlist?'
    });
  }

  // Check for existing RSVP
  const existingRsvp = db.get('rsvps')
    .find({ eventId, userId })
    .value();

  if (existingRsvp) {
    const oldStatus = existingRsvp.status;
    const updatedRsvp = {
      ...existingRsvp,
      status
    };
    
    db.get('rsvps')
      .find({ id: existingRsvp.id })
      .assign({ status })
      .write();

    // Update seats remaining based on status changes
    if (oldStatus === 'yes' && status === 'no') {
      db.get('events')
        .find({ id: eventId })
        .assign({ seatsRemaining: event.seatsRemaining + 1 })
        .write();
    } else if (oldStatus === 'no' && status === 'yes') {
      if (event.seatsRemaining > 0) {
        db.get('events')
          .find({ id: eventId })
          .assign({ seatsRemaining: event.seatsRemaining - 1 })
          .write();
      }
    } else if (oldStatus === 'waitlist' && status === 'yes') {
      if (event.seatsRemaining > 0) {
        db.get('events')
          .find({ id: eventId })
          .assign({ seatsRemaining: event.seatsRemaining - 1 })
          .write();
      }
    } else if (oldStatus === 'yes' && status === 'waitlist') {
      db.get('events')
        .find({ id: eventId })
        .assign({ seatsRemaining: event.seatsRemaining + 1 })
        .write();
    }

    return res.status(200).json(updatedRsvp);
  }

  // Create new RSVP
  const newRsvp = {
    id: `r${Date.now()}`,
    eventId,
    userId,
    status
  };

  db.get('rsvps').push(newRsvp).write();

  // Update seats remaining if RSVP is "yes"
  if (status === 'yes') {
    db.get('events')
      .find({ id: eventId })
      .assign({ seatsRemaining: event.seatsRemaining - 1 })
      .write();
  }

  res.status(201).json(newRsvp);
});

// PATCH /rsvps/:id - Update RSVP status (optional)
app.patch('/rsvps/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const db = router.db;
  const rsvp = db.get('rsvps').find({ id: req.params.id }).value();

  if (!rsvp) {
    return res.status(404).json({ error: 'RSVP not found' });
  }

  const event = db.get('events').find({ id: rsvp.eventId }).value();
  if (!event) {
    return res.status(404).json({ error: 'Event not found' });
  }

  // Check if event is full when trying to change to "yes"
  if (status === 'yes' && event.seatsRemaining <= 0 && rsvp.status !== 'yes') {
    return res.status(409).json({
      error: 'Event is full',
      message: 'This event is full. Would you like to join the waitlist?'
    });
  }

  const oldStatus = rsvp.status;
  db.get('rsvps')
    .find({ id })
    .assign({ status })
    .write();

  // Update seats remaining based on status changes
  if (oldStatus === 'yes' && status === 'no') {
    db.get('events')
      .find({ id: rsvp.eventId })
      .assign({ seatsRemaining: event.seatsRemaining + 1 })
      .write();
  } else if (oldStatus === 'no' && status === 'yes') {
    if (event.seatsRemaining > 0) {
      db.get('events')
        .find({ id: rsvp.eventId })
        .assign({ seatsRemaining: event.seatsRemaining - 1 })
        .write();
    }
  } else if (oldStatus === 'waitlist' && status === 'yes') {
    if (event.seatsRemaining > 0) {
      db.get('events')
        .find({ id: rsvp.eventId })
        .assign({ seatsRemaining: event.seatsRemaining - 1 })
        .write();
    }
  } else if (oldStatus === 'yes' && status === 'waitlist') {
    db.get('events')
      .find({ id: rsvp.eventId })
      .assign({ seatsRemaining: event.seatsRemaining + 1 })
      .write();
  }

  const updatedRsvp = db.get('rsvps').find({ id }).value();
  res.status(200).json(updatedRsvp);
});

app.use(router);

const PORT = 5175;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
