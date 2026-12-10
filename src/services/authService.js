const bcrypt = require('bcryptjs');
const User = require('../models/User');
exports.authenticate = async (email, password) => {
 if (typeof email !== 'string' || typeof password !== 'string') throw Object.assign(new Error('Identifiants invalides.'), {status:400});
 const user = await User.findOne({email:email.trim().toLowerCase()});
 if (!user || !(await bcrypt.compare(password,user.password))) throw Object.assign(new Error('Email ou mot de passe incorrect.'), {status:401});
 return {id:user.id, username:user.username, email:user.email};
};
