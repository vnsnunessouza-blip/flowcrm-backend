const router = require('express').Router();
const Contact = require('../models/Contact');
const STAGES = ['new','qualified','proposal','negotiation','won','lost'];

router.get('/', async (_, res) => {
  const contacts = await Contact.find({ status: { $in: STAGES } });
  const grouped = STAGES.reduce((acc, s) => { acc[s] = contacts.filter(c => c.status === s); return acc; }, {});
  res.json(grouped);
});

router.patch('/:id/stage', async (req, res) => {
  const { stage } = req.body;
  if (!STAGES.includes(stage)) return res.status(400).json({ error: 'Estagio invalido' });
  res.json(await Contact.findByIdAndUpdate(req.params.id, { status: stage }, { new: true }));
});

module.exports = router;
