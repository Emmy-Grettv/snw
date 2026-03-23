import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToOne, OneToMany } from 'typeorm';
import { Employment } from './employment.entity';
import { Medical } from './medical.entity';
import { Beneficiary } from './beneficiary.entity';
import { Declaration } from './declaration.entity';

@Entity('applicants')
export class Applicant {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  nationalId: string;

  @Column()
  fullName: string;

  @Column({ type: 'date' })
  dateOfBirth: Date;

  @Column()
  gender: string;

  @Column()
  maritalStatus: string;

  @Column({ type: 'float' })
  height: number;

  @Column({ type: 'float' })
  weight: number;

  @Column({ nullable: true })
  mobileNumber: string;

  @Column({ nullable: true })
  emailAddress: string;

  @Column({ nullable: true })
  residentialAddress: string;

  @CreateDateColumn()
  createdAt: Date;

  @OneToOne(() => Employment, employment => employment.applicant)
  employment: Employment;

  @OneToOne(() => Medical, medical => medical.applicant)
  medical: Medical;

  @OneToMany(() => Beneficiary, beneficiary => beneficiary.applicant)
  beneficiaries: Beneficiary[];

  @OneToOne(() => Declaration, declaration => declaration.applicant)
  declaration: Declaration;
}
