const labels = {catwayNumber:'Numéro du catway',catwayType:'Type du catway',catwayState:'État du catway',clientName:'Nom du client',boatName:'Nom du bateau',startDate:'Date de début',endDate:'Date de fin',username:'Nom utilisateur',email:'Adresse email',password:'Mot de passe'};
module.exports = (err,req,res,next)=>{
 if(res.headersSent)return next(err);
 if(err.code===11000)return res.status(409).json({message:'Cette donnée existe déjà.'});
 if(err.name==='ValidationError')return res.status(400).json({message:Object.values(err.errors).map(e=>{const label=labels[e.path]||'Champ';if(e.path==='endDate' && e.kind==='user defined')return 'La date de fin doit être postérieure à la date de début.';return `${label} : ${e.kind==='required'?'champ obligatoire':'valeur invalide'}.`;}).join(' ')});
 if(err.name==='CastError')return res.status(400).json({message:'Identifiant ou valeur invalide.'});
 const status=err.status||500;
 if(status>=500)console.error(err.name);
 res.status(status).json({message:status>=500?'Une erreur interne est survenue.':err.type==='entity.parse.failed'?'Le format JSON est invalide.':err.message});
};
