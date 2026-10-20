import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { EmployeController } from "./employe_controller";
import { Employe } from "./entities/employe_entity";
import { EmployeService } from "./employe_service";

@Module({
  imports: [TypeOrmModule.forFeature([Employe])],
  controllers: [EmployeController],
  providers: [EmployeService],
})
export class EmployeModule {}