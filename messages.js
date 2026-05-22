const router = require('express').Router();
const Contact = require('../models/Contact');
const Message = require('../models/Message');
const waService = require('../services/whatsappService');
const igService = require('../services/instagramService');

router.get('/:contactId', async (req, res) => {
  res.json(await Message.find({ contact: req.params.contactId }).sort({ timestamp: 1 }).limit(100));
});

router.post('/send', async (req, res) => {
  const { contactId, channel, content } = req.body;
  try {
    const contact = await Contact.findById(contactId);
    if (!contact) return res.status(404).json({ error: 'Contato nao encontrado' });

    let externalResult;
    if (channel === 'whatsapp') {
      if (!contact.phone) return res.status(400).json({ error: 'Sem numero WhatsApp' });
      externalResult = await waService.sendText(contact.phone, content);
    } else if (channel === 'instagram') {
      if (!contact.instagram) return res.status(400).json({ error: 'Sem PSID Instagram' });
      externalResult = await igService.sendText(contact.instagram, content);
    } else {
      return res.status(400).json({ error: 'Canal invalido' });
    }

    const message = await Message.create({
      contact: contactId, channel, direction: 'outbound', content,
      externalId: externalResult?.messages?.[0]?.id || externalResult?.message_id,
    });

    await Contact.findByIdAndUpdate(contactId, { lastContact: new Date() });
    req.io?.emit('new_message', { contactId, channel, message });
    res.json(message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
