const router = require('express').Router();
const Contact = require('../models/Contact');

router.get('/',       async (_, res) => res.json(await Contact.find().sort({ updatedAt: -1 })));
router.get('/:id',    async (req, res) => {
  const c = await Contact.findById(req.params.id);
  c ? res.json(c) : res.status(404).json({ error: 'Nao encontrado' });
});
router.post('/',      async (req, res) => res.status(201).json(await Contact.create(req.body)));
router.patch('/:id',  async (req, res) => res.json(await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true })));
router.delete('/:id', async (req, res) => { await Contact.findByIdAndDelete(req.params.id); res.json({ ok: true }); });

module.exports = router;
