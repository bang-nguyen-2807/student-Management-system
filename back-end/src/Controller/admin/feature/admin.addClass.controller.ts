import { AdminAddClassServices } from "../../../Services/admin/feature/admin.addClass.services";
import { Request, Response } from "express";
import { StatusCodes } from 'http-status-codes';

export class AdminAddClassController{
    private adminAddClassServices : AdminAddClassServices;
    constructor(){
        this.adminAddClassServices = new AdminAddClassServices();
    }
    async addClassController(req : Request , res : Response){
        try{
            const body = await req.body;
            if(!body){
                return res.status(StatusCodes.BAD_REQUEST).json({status : StatusCodes.BAD_REQUEST , message : "missing data"});
            }
            const result = await this.adminAddClassServices.addClassServices(req)
            if(result){
                return res.status(StatusCodes.OK).json(result);
            }else{
                return res.status(StatusCodes.BAD_REQUEST).json({status : StatusCodes.BAD_REQUEST , message : "failed add class"});
            }
        }catch{
            return res.status(StatusCodes.BAD_REQUEST).json({status : StatusCodes.BAD_REQUEST , message : "failed add class"});
        }
    }
}