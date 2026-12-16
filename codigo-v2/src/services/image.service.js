const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const sharp = require('sharp');

const uploadDir = path.resolve(__dirname, '../../uploads');
const plantUploadDir = path.join(uploadDir, 'plants');
fs.mkdirSync(plantUploadDir, { recursive: true });

function checkImageBufferSignature(bytes, mimetype) {
  if (!Buffer.isBuffer(bytes) || bytes.length < 12) return false;
  const png = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const jpg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const webp = bytes.subarray(0, 4).toString('ascii') === 'RIFF' && bytes.subarray(8, 12).toString('ascii') === 'WEBP';
  return mimetype === 'image/png' ? png : mimetype === 'image/jpeg' ? jpg : mimetype === 'image/webp' ? webp : false;
}

function imageName() { return `${crypto.randomUUID()}.webp`; }

module.exports = { uploadDir, plantUploadDir, checkImageBufferSignature, imageName, sharp };
