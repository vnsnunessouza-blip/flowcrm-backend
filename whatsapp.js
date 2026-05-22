// Webhook WhatsApp (Evolution API) — configure no painel da Evolution API
const router = require('express').Router();
const Contact = require('../models/Contact');
const Message = require('../models/Message');

router.post('/', async (req, res) => {
  try {
    const { event, data } = req.body;
    if (event !== 'messages.upsert') return res.sendStatus(200);
    const msg = data?.message;
    if (!msg || msg.key?.fromMe) return res.sendStatus(200);

    const phone = msg.key.remoteJid.replace('@s.whatsapp.net', '');
    const text  = msg.message?.conversation || msg.message?.extendedTextMessage?.text || '[midia]';

    let contact = await Contact.findOne({ phone });
    if (!contact) {
      contact = await Contact.create({ name: data.pushName || phone, phone, channels: ['whatsapp'] });
    }

    const message = await Message.create({
      contact: contact._id, channel: 'whatsapp', direction: 'inbound',
      content: text, externalId: msg.key.id, timestamp: new Date(msg.messageTimestamp * 1000),
    });

    await Contact.findByIdAndUpdate(contact._id, { lastContact: new Date() });
    req.io?.emit('new_message', { contactId: contact._id, channel: 'whatsapp', message });

    res.sendStatus(200);
  } catch (err) {
    console.error('WhatsApp webhook erro:', err);
    res.sendStatus(500);
  }
});

module.exports = router;
