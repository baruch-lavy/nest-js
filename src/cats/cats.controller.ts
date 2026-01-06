import { Controller, Get, Req } from "@nestjs/common";
import type { Request } from "express";
import { CatsService } from "./cats.service";

@Controller('cats')
export class CatsController {
    constructor(private readonly catServise : CatsService ) {}
    @Get()
    findAll(@Req() request : Request) : string {
        console.log(request.headers);
        return this.catServise.findAll()
    }
} 