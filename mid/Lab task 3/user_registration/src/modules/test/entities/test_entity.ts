
import { Entity, Column } from "typeorm";

@Entity({ name: "tests" })
export class Test {
  @Column()
  full_name!: string;

  @Column()
  email!: string;

  @Column()
  password!: string;

  @Column()
  age!: number;

  @Column()
  phnNo!: string;

  @Column()
  account_type!: string;

  @Column({ nullable: true })
  address?: string;
}
