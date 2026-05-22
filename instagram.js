// Webhook Instagram (Meta Graph API)
// GET para verificação, POST para receber mensagens
const router = require('express').Router();
const Contact = require('../models/Contact');
const Message = require('../models/Message');
const igService = require('../services/instagramService');

router.get('/', (req, res) => {
  if (req.query['hub.mode'] === 'subscribe' && req.query['hub.verify_token'] === process.env.META_VERIFY_TOKEN) {
    return res.status(200).send(req.query['hub.challenge']);
  }
  res.sendStatus(403);
});

router.post('/', async (req, res) => {
  try {
    if (req.body.object !== 'instagram') return res.sendStatus(200);

    for (const entry of req.body.entry || []) {
      for (const event of entry.messaging || []) {
        if (!event.message || event.message.is_echo) continue;

        const psid = event.sender.id;
        const text = event.message.text || '[midia]';

        let name = psid;
        try { const p = await igService.getProfile(psid); name = p.name || psid; } catch (_) {}

        let contact = await Contact.findOne({ instagram: psid });
        if (!contact) {
          contact = await Contact.create({ name, instagram: psid, channels: ['instagram'] });
        }

        const message = await Message.create({
          contact: contact._id, channel: 'instagram', direction: 'inbound',
          content: text, externalId: event.message.mid, timestamp: new Date(event.timestamp),
        });

        await Contact.findByIdAndUpdate(contact._id, { lastContact: new Date() });
        req.io?.emit('new_message', { contactId: contact._id, channel: 'instagram', message });
      }
    }
    res.sendStatus(200);
  } catch (err) {
    console.error('Instagram webhook erro:', err);
    res.sendStatus(500);
  }
});

module.exports = router;
