import { Router } from 'express';
import { validateApplication, validId } from '../utils/validation.js';

export function applicationsRouter(repository) {
  const router = Router();

  router.param('id', (req, res, next, id) => {
    if (!validId(id)) return res.status(400).json({ message: 'Invalid application ID.' });
    next();
  });

  const checkBody = (req, res, next) => {
    const { fields, errors } = validateApplication(req.body);
    if (Object.keys(errors).length) {
      return res.status(400).json({ message: 'Please correct the highlighted fields.', errors });
    }
    req.applicationFields = fields;
    next();
  };
  const notFound = res => res.status(404).json({ message: 'Application not found.' });

  router.get('/', async (req, res) => {
    res.json(await repository.list());
  });
  router.get('/:id', async (req, res) => {
    const application = await repository.get(req.params.id);
    if (!application) return notFound(res);
    res.json(application);
  });
  router.post('/', checkBody, async (req, res) => {
    const application = await repository.create(req.applicationFields);
    res.status(201).json(application);
  });
  router.put('/:id', checkBody, async (req, res) => {
    const application = await repository.update(req.params.id, req.applicationFields);
    if (!application) return notFound(res);
    res.json(application);
  });
  router.delete('/:id', async (req, res) => {
    const application = await repository.remove(req.params.id);
    if (!application) return notFound(res);
    res.status(204).end();
  });
  return router;
}
