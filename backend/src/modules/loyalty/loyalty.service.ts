import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LoyaltyCard } from './entities/loyalty-card.entity';
import { LoyaltyTier } from './enums/loyalty-tier.enum';

@Injectable()
export class LoyaltyService {
  constructor(
    @InjectRepository(LoyaltyCard)
    private readonly loyaltyRepo: Repository<LoyaltyCard>,
  ) {}

  async addPoints(clientId: string, amount: number): Promise<LoyaltyCard> {
    let card = await this.loyaltyRepo.findOne({ where: { clientId } });
    
    if (!card) {
      card = this.loyaltyRepo.create({ clientId, points: 0, tier: LoyaltyTier.BRONZE });
    }

    card.points += Math.floor(amount);
    
    // Tier Logic
    if (card.points > 1000) card.tier = LoyaltyTier.GOLD;
    else if (card.points > 500) card.tier = LoyaltyTier.SILVER;

    return this.loyaltyRepo.save(card);
  }
}