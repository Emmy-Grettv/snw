import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Applicant } from './applicant.entity';

@Entity('beneficiaries')
export class Beneficiary {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  relationship: string;

  @Column()
  percentage: number;

  @Column({ name: 'national_id', nullable: true })
  nationalId: string;

  @Column({ nullable: true })
  contact: string;

  @Column({ name: 'applicant_id' })
  applicantId: string;

  @ManyToOne(() => Applicant, applicant => applicant.beneficiaries, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'applicant_id' })
  applicant: Applicant;
}
