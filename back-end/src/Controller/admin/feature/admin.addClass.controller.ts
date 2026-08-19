import { AdminAddClassServices } from "../../../Services/admin/feature/admin.addClass.services";
import {Request , Response} from "express"
export class AdminAddClassController{
    private adminAddClassServices : AdminAddClassServices;
    constructor(){
        this.adminAddClassServices = new AdminAddClassServices();
    }
    async addClassController(req : Request , res : Response){
        try{
            const body = await req.body;
            if(!body){
                return res.status(400).json({status : 400 , message : "missing data"});
            }
            const result = await this.adminAddClassServices.addClassServices(req)
            if(result){
                return res.status(200).json(result);
            }else{
                return res.status(400).json({status : 400 , message : "failed add class"});
            }
        }catch{
            return res.status(400).json({status : 400 , message : "failed add class"});
        }
    }
}