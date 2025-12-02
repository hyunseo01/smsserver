import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity({ name: 'sms_events' })
@Index('idx_chat_id_created_at', ['chatId', 'createdAt'])
export class SmsEvent {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: string;

  @Column()
  chatId: string;

  @Column()
  sender: string;

  @Column({ type: 'text' })
  body: string;

  @Column({ type: 'datetime' })
  receivedAt: Date;

  @Column()
  deviceId: string;

  @CreateDateColumn()
  createdAt: Date;
}
