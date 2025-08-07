import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Challenge extends Document {
  @Prop({ required: true })
  title: string;

  @Prop()
  category: string;

  @Prop()
  description: string;

  @Prop()
  difficulty: string;

  @Prop({ type: Types.ObjectId, ref: 'Manager' })
  manager: Types.ObjectId;
}

export const ChallengeSchema = SchemaFactory.createForClass(Challenge);
