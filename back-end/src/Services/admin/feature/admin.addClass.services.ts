import { AdminAddClassRepo } from "../../../Repositories/admin/feature/admin.addClass.repositories";
import {Request} from "express"
export class AdminAddClassServices{
    private adminAddClassRepo : AdminAddClassRepo;
    constructor(){
        this.adminAddClassRepo = new AdminAddClassRepo();
    }
    async addClassServices(req : Request){
        const addClass = await this.adminAddClassRepo.addClass(req);
        if(addClass){
            return addClass;
        }
        return {status : 400 , message : "failed add class"}
    }
}