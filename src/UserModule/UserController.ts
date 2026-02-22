import { Body, Controller, Get, Param, Post, Res } from "@nestjs/common";
import { BD } from "./UserConnection";
import { UserServices } from "./UserServices";
import type { Response } from "express";
import * as UserTypes from "./UserInterfaces";


@Controller()

export class UserController {

    constructor(private readonly Conexao: BD, private readonly Services: UserServices) { }





    @Get("/")

    public async GetUser(@Res() res: Response) {

        const Getter: object = await this.Services.GetUser()

        res.send(Getter)

    }




    @Get("/user/:ID")

    public async GetUserByID(@Param('ID') ID: number, @Res() res: Response) {
        const GettingUser: object = await this.Services.GetUserByID(ID)
        res.send(GettingUser)
    }



    @Post("/")

    public async Create(@Body() data: UserTypes.User, @Res() res: Response) {

        try {

            await this.Services.PostUser(data)
            res.status(200).send("Usuário Criado Com Sucesso!")

        }

        catch (error) {
            res.status(400).send("Esse Usuário Já Existe!")

        }

    }

}