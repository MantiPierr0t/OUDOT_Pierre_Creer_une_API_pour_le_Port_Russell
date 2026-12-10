const service = require('../services/authService');
const {reset} = require('../middleware/loginLimit');
exports.register = (req,res) => res.status(403).json({message:'Inscription publique désactivée.'});
exports.login = async (req,res,next) => { try {
 const user = await service.authenticate(req.body.email,req.body.password);
 await new Promise((resolve,reject)=>req.session.regenerate(e=>e?reject(e):resolve()));
 req.session.user=user;
 await new Promise((resolve,reject)=>req.session.save(e=>e?reject(e):resolve()));
 reset(req.ip); res.json({message:'Connexion réussie.',user});
 } catch(e){next(e);} };
exports.me = (req,res)=>res.json({user:req.session.user});
exports.logout = (req,res,next)=>req.session.destroy(e=>{if(e)return next(e);res.clearCookie('connect.sid');if(req.originalUrl.startsWith('/api/'))return res.json({message:'Déconnexion réussie.'});res.redirect('/');});
