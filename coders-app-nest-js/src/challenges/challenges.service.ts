// src/challenges/challenges.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Challenge } from './schemas/challenge.schema';
import { Model } from 'mongoose';
import { CreateChallengeDto } from './dto/create-challenge.dto';
import { UpdateChallengeDto } from './dto/update-challenge.dto';

@Injectable()
export class ChallengesService {
  constructor(
    @InjectModel(Challenge.name)
    private readonly challengeModel: Model<Challenge>,
  ) {}

  async findAll(managerId: string) {
    return this.challengeModel
      .find({ manager: managerId }) // restrict to manager's challenges
      .populate('manager');
  }

  async findOne(id: string) {
    const challenge = await this.challengeModel.findById(id).populate('manager');
    if (!challenge) {
      throw new NotFoundException('Challenge not found');
    }
    return challenge;
  }

  async create(dto: CreateChallengeDto) {
    const newChallenge = new this.challengeModel(dto);
    return newChallenge.save();
  }

  async update(id: string, dto: UpdateChallengeDto) {
    const updated = await this.challengeModel.findByIdAndUpdate(id, dto, { new: true });
    if (!updated) {
      throw new NotFoundException('Challenge not found');
    }
    return updated;
  }

  async remove(id: string) {
    const deleted = await this.challengeModel.findByIdAndDelete(id);
    if (!deleted) {
      throw new NotFoundException('Challenge not found');
    }
    return deleted;
  }
}
