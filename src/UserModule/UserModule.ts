import { Module } from "@nestjs/common";
import { UserController } from "./UserController";
import { BD } from "./UserConnection";
import { UserServices } from "./UserServices";

@Module
    (
        {

            imports: [],
            controllers: [UserController],
            providers: [BD, UserServices]

        }
    )
export class UserModule { }