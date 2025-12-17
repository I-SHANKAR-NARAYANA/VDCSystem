const generateCardNumber = () => {
  let num = '4';
  for (let i = 0; i < 15; i++) num += Math.floor(Math.random() * 10);
  return num;
};
const generateCVV = () => String(Math.floor(100 + Math.random() * 900));
const generateExpiry = () => {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 3);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yy = String(d.getFullYear()).slice(2);
  return mm + '/' + yy;
};
module.exports = { generateCardNumber, generateCVV, generateExpiry };
