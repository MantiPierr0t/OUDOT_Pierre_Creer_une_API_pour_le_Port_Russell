const string = { type: 'string' };
const email = { type: 'string', format: 'email' };
const number = { type: 'integer', minimum: 1 };
const password = { type: 'string', minLength: 8, writeOnly: true };
const date = { type: 'string', format: 'date', example: '2026-12-04' };
const obj = (properties, required = []) => ({ type: 'object', properties, required });
const ref = name => ({ $ref: '#/components/schemas/' + name });
const schemas = {
  Message: obj({ message: string }),
  User: obj({ _id: string, username: string, email }),
  UserInput: obj({ username: string, email, password }, ['username','email','password']),
  UserUpdate: obj({ username: string, email, password }),
  Login: obj({ email, password }, ['email','password']),
  Catway: obj({ catwayNumber: number, catwayType: { type: 'string', enum: ['long','short'] }, catwayState: string }, ['catwayNumber','catwayType','catwayState']),
  CatwayUpdate: obj({ catwayState: string }, ['catwayState']),
  ReservationInput: obj({ clientName: string, boatName: string, startDate: date, endDate: { ...date, example: '2026-12-07' } }, ['clientName','boatName','startDate','endDate']),
  ReservationUpdate: obj({ clientName: string, boatName: string, startDate: date, endDate: date }),
  Reservation: obj({ _id: string, catwayNumber: number, clientName: string, boatName: string, startDate: {type:'string',format:'date-time'}, endDate: {type:'string',format:'date-time'} }),
  Session: obj({ message: string, user: ref('User') })
};
const json = schema => ({ 'application/json': { schema } });
const response = (description, schema = ref('Message')) => ({ description, content: json(schema) });
const list = name => ({ type: 'array', items: ref(name) });
const param = (name, schema) => ({ name, in: 'path', required: true, schema });
const id = param('id', number), rid = param('idReservation', string), mail = param('email', email);
function op(tag, summary, { body, result = ref('Message'), status = 200, params = [], publicRoute = false, errors = [] } = {}) {
  const responses = { [status]: response('Succès', result), 500: response('Erreur interne') };
  if (!publicRoute) responses[401] = response('Authentification nécessaire');
  for (const code of errors) responses[code] = response(({400:'Données invalides',401:'Identifiants incorrects',403:'Accès interdit',404:'Ressource introuvable',409:'Conflit',429:'Trop de tentatives'})[code]);
  return { tags:[tag], summary, security: publicRoute ? [] : [{ sessionCookie: [] }], parameters: params, ...(body ? {requestBody:{required:true,content:json(ref(body))}} : {}), responses };
}
module.exports = { openapi:'3.0.3', info:{title:'API Port de Plaisance Russell',version:'1.0.0',description:'Connectez-vous via POST /login dans Swagger ; le navigateur conserve le cookie de session. Le premier compte est créé avec npm run create-user.'}, servers:[{url:'/api'}], components:{schemas,securitySchemes:{sessionCookie:{type:'apiKey',in:'cookie',name:'connect.sid'}}}, paths:{
  '/register':{post:{tags:['Authentification'],summary:'Inscription publique désactivée',security:[],responses:{403:response('Accès interdit')}}},
  '/login':{post:op('Authentification','Connexion',{body:'Login',result:ref('Session'),publicRoute:true,errors:[400,401,429]})},
  '/me':{get:op('Authentification','Utilisateur connecté',{result:ref('Session')})},
  '/logout':{get:op('Authentification','Déconnexion',{publicRoute:true})},
  '/health':{get:op('Service','État de l’API',{publicRoute:true})},
  '/catways':{get:op('Catways','Lister',{result:list('Catway')}),post:op('Catways','Créer',{body:'Catway',result:ref('Catway'),status:201,errors:[400,409]})},
  '/catways/{id}':{get:op('Catways','Consulter',{params:[id],result:ref('Catway'),errors:[400,404]}),put:op('Catways','Modifier l’état',{params:[id],body:'CatwayUpdate',result:ref('Catway'),errors:[400,404]}),delete:op('Catways','Supprimer',{params:[id],errors:[400,404,409]})},
  '/catways/{id}/reservations':{get:op('Réservations','Lister',{params:[id],result:list('Reservation'),errors:[400,404]}),post:op('Réservations','Créer',{params:[id],body:'ReservationInput',result:ref('Reservation'),status:201,errors:[400,404,409]})},
  '/catways/{id}/reservations/{idReservation}':{get:op('Réservations','Consulter',{params:[id,rid],result:ref('Reservation'),errors:[400,404]}),put:op('Réservations','Modifier',{params:[id,rid],body:'ReservationUpdate',result:ref('Reservation'),errors:[400,404,409]}),delete:op('Réservations','Supprimer',{params:[id,rid],errors:[400,404]})},
  '/users':{get:op('Utilisateurs','Lister',{result:list('User')}),post:op('Utilisateurs','Créer',{body:'UserInput',result:ref('User'),status:201,errors:[400,409]})},
  '/users/{email}':{get:op('Utilisateurs','Consulter',{params:[mail],result:ref('User'),errors:[404]}),put:op('Utilisateurs','Modifier',{params:[mail],body:'UserUpdate',result:ref('User'),errors:[400,404,409]}),delete:op('Utilisateurs','Supprimer',{params:[mail],errors:[400,404]})}
}};
