const express = require("express");

const router = express.Router();

const publicationController = require("../controllers/publicationController");

const auth = require("../middleware/authMiddleware");


router.post("/", auth, publicationController.create);
router.get("/", auth, publicationController.all);
router.put("/:id", auth, publicationController.update);
router.delete("/:id", auth, publicationController.delete);

module.exports = router;
