// Instagram via Meta Graph API — https://developers.facebook.com/docs/messenger-platform
const axios = require('axios');

const BASE = 'https://graph.facebook.com/v19.0';

async function sendText(recipientId, text) {
  const { data } = await axios.post(
    BASE + '/' + process.env.META_PAGE_ID + '/messages',
    { recipient: { id: recipientId }, message: { text }, messaging_type: 'RESPONSE' },
    { params: { access_token: process.env.META_ACCESS_TOKEN } }
  );
  return data;
}

async function sendImage(recipientId, imageUrl) {
  const { data } = await axios.post(
    BASE + '/' + process.env.META_PAGE_ID + '/messages',
    {
      recipient: { id: recipientId },
      message: { attachment: { type: 'image', payload: { url: imageUrl, is_reusable: true } } },
    },
    { params: { access_token: process.env.META_ACCESS_TOKEN } }
  );
  return data;
}

async function getProfile(psid) {
  const { data } = await axios.get(BASE + '/' + psid, {
    params: { fields: 'name,profile_pic', access_token: process.env.META_ACCESS_TOKEN },
  });
  return data;
}

module.exports = { sendText, sendImage, getProfile };
