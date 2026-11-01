import { Column, Entity } from "typeorm";

@Entity({ name: "users" })
export class User {
  @Column()
  id!:string;

  @Column()
  full_name!: string;

  @Column()
  email!: string;

  @Column()
  password!: string;

  @Column()
  age!:number;

  @Column()
    phnNo!:string;

    @Column()
    account_type!:string;

    @Column()
    address?:string;


}

