
const express = require('express');
const router = express.Router();
const controller = require('../controllers/bookController');

router.get('/', controller.list);

router.get('/new', controller.showAdd);
router.post('/new', controller.add);

router.get('/:id/edit', controller.showEdit);
router.post('/:id/edit', controller.edit);

router.post('/:id/delete', controller.delete);

router.get('/:id', controller.detail);

module.exports = router;
