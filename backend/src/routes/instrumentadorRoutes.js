const express = require("express");

const instrumentadorController =
    require("../controllers/instrumentadorController");

const router = express.Router();

router.get(
    "/",
    instrumentadorController.listarTodos
);
router.get(
    "/:id",
    instrumentadorController.buscarPorId
);

router.post(
    "/",
    instrumentadorController.criar
);
router.patch(
    "/:id",
    instrumentadorController.atualizar
);
router.delete(
    "/:id",
    instrumentadorController.remover
);
module.exports = router;