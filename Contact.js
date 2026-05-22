const mongoose = require('mongoose');
const contactSchema = new mongoose.Schema({
  name:         { type: String, required: true },
  phone:        String,
  instagram:    String,
  channels:     [{ type: String, enum: ['whatsapp', 'instagram'] }],
  status:       { type: String, enum: ['new','qualified','proposal','negotiation','won','lost'], default: 'new' },
  dealValue:    { type: Number, default: 0 },
  tags:         [String],
  notes:        String,
  lastContact:  Date,
}, { timestamps: true });
module.exports = mongoose.model('Contact', contactSchema);
