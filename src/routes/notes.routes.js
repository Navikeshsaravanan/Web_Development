import { Router } from "express";
import log from "../middleware/logger.middleware.js";
import {validNote} from "../middleware/validNote.middleware.js";
import notesDisp from "../controllers/notes.controllers.js";
import notesTitle from "../controllers/notesTitle.controllers.js"
import addNotes from "../controllers/addNotes.controller.js"
import putNotes from "../controllers/putNotes.controller.js"
import deleteNotes from "../controllers/delete.controller.js"
import errorHandler from "../controllers/errorHandler.contollers.js"
import invalidRoutes from "../controllers/invalidRoutes.controller.js"
import { verifyToken } from "../middleware/auth.middleware.js";
const router = Router();

router.use(log);
router.use("/api/notes", verifyToken);

router.get('/api/notes',notesDisp);
router.get('/api/notes/:title',notesTitle);
router.post("/api/notes",validNote,addNotes);
router.put("/api/notes",putNotes);
router.delete('/api/notes',validNote,deleteNotes);
// 404 (after all routes)
router.use(invalidRoutes);
// Error handler (last, must have 4 params)
router.use(errorHandler);

export default router;
