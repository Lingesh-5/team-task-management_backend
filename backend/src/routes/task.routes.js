const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const ctrl = require('../controllers/task.controller');

router.post('/', auth, role('ADMIN'), ctrl.createTask);
router.get('/', auth, ctrl.getTasks);
router.patch('/:id', auth, ctrl.updateTask);

module.exports = router;
