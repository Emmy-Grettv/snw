import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Applicant } from './applicant.entity';

@Entity('medical')
export class Medical {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text' })
  conditions: string;

  @Column({ type: 'text' })
  allergies: string;

  @Column({ name: 'applicant_id' })
  applicantId: string;

  @ManyToOne(() => Applicant, applicant => applicant.medical, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'applicant_id' })
  applicant: Applicant;
}
