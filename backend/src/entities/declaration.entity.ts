import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Applicant } from './applicant.entity';

@Entity('declarations')
export class Declaration {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ default: false })
  agreed: boolean;

  @Column({ type: 'timestamp', nullable: true })
  signedAt: Date;

  @Column({ name: 'applicant_id' })
  applicantId: string;

  @ManyToOne(() => Applicant, applicant => applicant.declaration, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'applicant_id' })
  applicant: Applicant;
}
