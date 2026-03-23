import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Applicant } from './applicant.entity';

@Entity('employment')
export class Employment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'company_name', nullable: true })
  companyName: string;

  @Column({ name: 'employee_number', nullable: true })
  employeeNumber: string;

  @Column({ name: 'job_occupation', nullable: true })
  jobOccupation: string;

  @Column({ name: 'date_of_joining', type: 'date', nullable: true })
  dateOfJoining: Date;

  @Column({ type: 'float', nullable: true })
  salary: number;

  @Column({ name: 'applicant_id' })
  applicantId: string;

  @ManyToOne(() => Applicant, applicant => applicant.employment, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'applicant_id' })
  applicant: Applicant;
}
