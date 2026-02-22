import { Injectable } from "@nestjs/common";
import { BD } from "./UserConnection";
import sql from "mssql";
import * as bcrypt from "bcryptjs";
import { User } from "./UserInterfaces";

const table = process.env.DB_TABELA


@Injectable()

export class UserServices {
  constructor(private Conexao: BD) { }

  async PostUser(data: User) {
    await this.Conexao.Connect();

    const checkUser = await new sql.Request()
      .input("Email", sql.VarChar, data.Email)
      .query(`SELECT EMAIL FROM ${table} WHERE EMAIL = @Email`);


    if (checkUser.recordset.length == 0) {

      const hashedPassword = await bcrypt.hash(data.Senha, 10);

      await new sql.Request()
        .input("Nome", sql.VarChar, data.Nome)
        .input("Email", sql.VarChar, data.Email)
        .input("Senha", sql.VarChar, hashedPassword)
        .query
        (
          `
          INSERT INTO ${table} (NOME, EMAIL, SENHA)
          VALUES (@Nome, @Email, @Senha)
        `
        );





      console.log("Conta criada com sucesso!")

    } else {
      console.log("Conta já existente!")
    }
  }


  public async GetUser(): Promise<object> {
    const pool = await this.Conexao.Connect().then(() => sql.query(`SELECT * FROM ${table}`))
    return pool
  }

  public async GetUserByID(id: number) {

    const pool = await this.Conexao.Connect().then(() => sql.query(`SELECT DISTINCT * FROM ${table} WHERE ID=${id}`))
    return pool



  }


  public async DelUser() {

  }
}
