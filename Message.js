const mongoose = require('mongoose');
const messageSchema = new mongoose.Schema({
  contact:    { type: mongoose.Schema.Types.ObjectId, ref: 'Contact', required: true },
  channel:    { type: String, enum: ['whatsapp', 'instagram'], required: true },
  direction:  { type: String, enum: ['inbound', 'outbound'], required: true },
  type:       { type: String, enum: ['text','image','audio','video','document'], default: 'text' },
  content:    String,
  mediaUrl:   String,
  externalId: String,
  status:     { type: String, enum: ['sent','delivered','read','failed'], default: 'sent' },
  timestamp:  { type: Date, default: Date.now },
}, { timestamps: true });
module.exports = mongoose.model('Message', messageSchema);
