import { Router } from "express";
import { AdminAddClassController } from "../../../Controller/admin/feature/admin.addClass.controller";

const router = Router();
const adminAddClassController = new AdminAddClassController();
router.post("/addClass" , (req , res)=>adminAddClassController.addClassController(req , res)) // admin/Class/addClass
export default router;