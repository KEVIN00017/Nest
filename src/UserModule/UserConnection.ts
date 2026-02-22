import { Injectable } from "@nestjs/common";
import sql from "mssql";
import dotenv from 'dotenv'

dotenv.config()




@Injectable()


export class BD {
    private config: object = ({
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        server: process.env.DB_SERVER,
        database: process.env.DB_DATA_BASE,
        options: {
            trustServerCertificate: true
        }
    })
    constructor() {

    };
    public async Connect(): Promise<any> {

        try {
            await sql.connect(this.config).then(() => console.log("Banco De Dados Conectado!."))
        } catch (error) {
            console.error(error)
            console.log("Algo de Errado não está certo!.")

        }

    }

}