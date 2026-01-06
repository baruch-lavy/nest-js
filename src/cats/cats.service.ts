import { Injectable } from "@nestjs/common";

@Injectable()
export class CatsService {
    findAll() : string {
        return 'this action returns all cats'
    }
}

