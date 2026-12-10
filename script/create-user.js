require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../src/models/User');

(async () => {
  const { BOOTSTRAP_USERNAME: username, BOOTSTRAP_EMAIL: email, BOOTSTRAP_PASSWORD: password } = process.env;
  if (!username || !email || !password || password.length < 8 || Buffer.byteLength(password) > 72) throw new Error('Renseignez BOOTSTRAP_USERNAME, BOOTSTRAP_EMAIL et BOOTSTRAP_PASSWORD (8 caractères minimum, 72 octets maximum).');
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/port_russell');
  await User.init();
  await User.create({ username, email, password: await bcrypt.hash(password, 12) });
  console.log('Compte créé. Retirez les variables BOOTSTRAP de votre environnement.');
})
().catch(err => { console.error(err.message); process.exitCode = 1; }).finally(() => mongoose.disconnect());
