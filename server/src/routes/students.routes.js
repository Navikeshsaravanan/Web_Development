import { Router } from "express";
import userValidate from "../utils/validator.util.js";
import mongoose from "mongoose";

const router = Router();

router.get("/api/fees", (req, res) => {

});

router.get("/api/marks", (req, res) => {

});

router.get("/api/attendance", (req, res) => {

});

router.get("/api/auth/me",(req,res)=>{
    
});

// Account Registration
router.post("/api/admin/register", userValidate, (req, res) => {

});

router.post("/api/faculty/register", userValidate, (req, res) => {

});

router.post("/api/student/register", userValidate, (req, res) => {

});

//issue jwt and auth
router.post("/api/auth/login",(req,res)=>{

});
router.post("/api/auth/logout ",(req,res)=>{

});


export default router;
