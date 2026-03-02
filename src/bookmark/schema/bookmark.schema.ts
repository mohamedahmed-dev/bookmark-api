import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class BookmarkDocument {
  @Prop({ type: String, required: true })
  url: string;

  @Prop({ type: String, required: true })
  title: string;

  @Prop({ type: String })
  description?: string;

  @Prop({ type: [String] })
  tags?: string[];
}

export const BookmarkSchema = SchemaFactory.createForClass(BookmarkDocument);
