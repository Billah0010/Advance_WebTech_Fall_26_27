import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateEmployesDto } from "./dto/create_employe.dto";
import { UpdateEmployesDto } from "./dto/update_employe.dto";
import { Employe } from "./entities/employe_entity";

@Injectable()
export class EmployeService {
  constructor(
    @InjectRepository(Employe)
    private readonly employeRepository: Repository<Employe>,
  ) {}

  create(createEmployeDto: CreateEmployesDto) {
    const employe = this.employeRepository.create(createEmployeDto);
    return this.employeRepository.save(employe);
  }

  findAll() {
    return this.employeRepository.find();
  }

  async findOne(id: string) {
    const employe = await this.employeRepository.findOneBy({ id });
    if (!employe) {
      throw new NotFoundException(`Employe with ID "${id}" not found`);
    }
    return employe;
  }

  async update(id: string, updateEmployeDto: UpdateEmployesDto) {
    const employe = await this.findOne(id);
    Object.assign(employe, updateEmployeDto);
    return this.employeRepository.save(employe);
  }

  async remove(id: string) {
    const employe = await this.findOne(id);
    await this.employeRepository.remove(employe);
    return employe;
  }
}