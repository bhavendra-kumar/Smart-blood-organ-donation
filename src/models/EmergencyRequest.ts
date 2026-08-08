import mongoose, { Schema, Document } from 'mongoose';

export interface IEmergencyRequest extends Document {
  hospitalId: mongoose.Types.ObjectId;
  hospitalName: string; // denormalized for faster reads
  patientType: string;
  bloodGroup: string;
  unitsNeeded: number;
  urgency: 'critical' | 'high' | 'medium';
  status: 'open' | 'fulfilled' | 'cancelled';
  location: {
    type: 'Point';
    coordinates: number[]; // [longitude, latitude]
  };
  createdAt: Date;
  updatedAt: Date;
}

const EmergencyRequestSchema: Schema = new Schema(
  {
    hospitalId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    hospitalName: { type: String, required: true },
    patientType: { type: String, required: true },
    bloodGroup: { type: String, required: true },
    unitsNeeded: { type: Number, required: true, min: 1 },
    urgency: { type: String, enum: ['critical', 'high', 'medium'], default: 'high' },
    status: { type: String, enum: ['open', 'fulfilled', 'cancelled'], default: 'open' },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true },
    }
  },
  { timestamps: true }
);

EmergencyRequestSchema.index({ location: '2dsphere' });
EmergencyRequestSchema.index({ bloodGroup: 1, status: 1 });

export default mongoose.models.EmergencyRequest || mongoose.model<IEmergencyRequest>('EmergencyRequest', EmergencyRequestSchema);
