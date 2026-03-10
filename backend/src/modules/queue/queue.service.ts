import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QueueEntry } from './entities/queue-entry.entity';
import { QueueStatus } from './enums/queue-status.enum';

@Injectable()
export class QueueService {
  constructor(
    @InjectRepository(QueueEntry)
    private readonly queueRepo: Repository<QueueEntry>,
  ) {}

  async joinQueue(clientId: string, barberId?: string): Promise<QueueEntry> {
    const lastEntry = await this.queueRepo.findOne({
      where: { status: QueueStatus.WAITING },
      order: { position: 'DESC' },
    });

    const position = lastEntry ? lastEntry.position + 1 : 1;
    const estimatedWait = position * 20; // 20 mins per person

    const entry = this.queueRepo.create({
      clientId,
      barberId,
      position,
      estimatedWait,
      status: QueueStatus.WAITING,
    });

    return this.queueRepo.save(entry);
  }

  async getNextInLine(barberId: string): Promise<QueueEntry | null> {
    return this.queueRepo.findOne({
      where: { barberId, status: QueueStatus.WAITING },
      order: { position: 'ASC' },
    });
  }
}