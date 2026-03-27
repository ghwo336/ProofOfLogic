import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  email: string;

  @Column({ type: 'enum', enum: ['google'] })
  provider: 'google';

  @Column()
  providerId: string;

  @CreateDateColumn()
  createdAt: Date;
}
