const service = require("../services/reservationService");
exports.list = async (req, res, next) => {
  try { res.status(200).json(await service.list(req.params, req.body, req.session.user)); } catch (error) { next(error); }
};
exports.get = async (req, res, next) => {
  try { res.status(200).json(await service.get(req.params, req.body, req.session.user)); } catch (error) { next(error); }
};
exports.create = async (req, res, next) => {
  try { res.status(201).json(await service.create(req.params, req.body, req.session.user)); } catch (error) { next(error); }
};
exports.update = async (req, res, next) => {
  try { res.status(200).json(await service.update(req.params, req.body, req.session.user)); } catch (error) { next(error); }
};
exports.remove = async (req, res, next) => {
  try { res.status(200).json(await service.remove(req.params, req.body, req.session.user)); } catch (error) { next(error); }
};
