import mongoose, { Schema, Document } from 'mongoose';

export interface IDonationRecord extends Document {
  donorId: mongoose.Types.ObjectId;
  hospitalId?: mongoose.Types.ObjectId; // Optional, might be direct donation event
  hospitalName?: string;
  type: 'blood' | 'organ';
  units: number;
  status: 'pending' | 'completed' | 'cancelled';
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

const DonationRecordSchema: Schema = new Schema(
  {
    donorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    hospitalId: { type: Schema.Types.ObjectId, ref: 'User' },
    hospitalName: { type: String },
    type: { type: String, enum: ['blood', 'organ'], required: true },
    units: { type: Number, default: 1 },
    status: { type: String, enum: ['pending', 'completed', 'cancelled'], default: 'completed' },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

DonationRecordSchema.index({ donorId: 1, date: -1 });

export default mongoose.models.DonationRecord || mongoose.model<IDonationRecord>('DonationRecord', DonationRecordSchema);
