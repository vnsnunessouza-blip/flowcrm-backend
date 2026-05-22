// WhatsApp via Evolution API — https://doc.evolution-api.com
const axios = require('axios');

const api = axios.create({
  baseURL: process.env.EVOLUTION_API_URL + '/message',
  headers: { 'Content-Type': 'application/json', 'apikey': process.env.EVOLUTION_API_KEY },
});
const INSTANCE = process.env.EVOLUTION_INSTANCE_NAME;

async function sendText(to, text) {
  const { data } = await api.post('/sendText/' + INSTANCE, {
    number: to,
    textMessage: { text },
  });
  return data;
}

async function sendImage(to, imageUrl, caption = '') {
  const { data } = await api.post('/sendMedia/' + INSTANCE, {
    number: to, mediatype: 'image', media: imageUrl, caption,
  });
  return data;
}

async function sendDocument(to, fileUrl, fileName) {
  const { data } = await api.post('/sendMedia/' + INSTANCE, {
    number: to, mediatype: 'document', media: fileUrl, fileName,
  });
  return data;
}

module.exports = { sendText, sendImage, sendDocument };
