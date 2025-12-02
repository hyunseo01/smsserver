import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SmsEvent } from './sms-event.entity';

export interface CreateSmsEventDto {
  chatId: string;
  sender: string;
  body: string;
  receivedAt: string; // ISO 문자열
  deviceId: string;
}

export interface QuerySmsEventDto {
  chatId?: string;
  keyword?: string;
  limit?: number;
  offset?: number;
}

@Injectable()
export class AppService {
  constructor(
    @InjectRepository(SmsEvent)
    private readonly repo: Repository<SmsEvent>,
  ) {}

  async createSmsEvent(dto: CreateSmsEventDto) {
    const entity = this.repo.create({
      chatId: dto.chatId,
      sender: dto.sender,
      body: dto.body,
      receivedAt: new Date(dto.receivedAt),
      deviceId: dto.deviceId,
    });

    return this.repo.save(entity);
  }

  async getSmsEvents(query: QuerySmsEventDto) {
    const qb = this.repo.createQueryBuilder('s').orderBy('s.createdAt', 'DESC');

    if (query.chatId) {
      qb.andWhere('s.chatId = :chatId', { chatId: query.chatId });
    }

    if (query.keyword) {
      qb.andWhere('s.body LIKE :kw', { kw: `%${query.keyword}%` });
    }

    const limit = query.limit && query.limit > 0 ? query.limit : 50;
    const offset = query.offset && query.offset >= 0 ? query.offset : 0;

    qb.take(limit).skip(offset);

    return qb.getMany();
  }
}
