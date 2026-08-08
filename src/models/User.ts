import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  role: 'donor' | 'hospital';
  
  // Donor specific fields
  donationInterest?: 'blood' | 'organ' | 'both';
  bloodGroup?: string;
  organType?: string;
  isAvailableForEmergency: boolean;
  isOnVacation: boolean;
  location?: {
    type: 'Point';
    coordinates: number[]; // [longitude, latitude]
  };
  
  // Common
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, select: false },
    role: { type: String, enum: ['donor', 'hospital'], default: 'donor' },
    
    // Donor specific
    donationInterest: { type: String, enum: ['blood', 'organ', 'both'] },
    bloodGroup: { type: String },
    organType: { type: String },
    
    // Availability & Location
    isAvailableForEmergency: { type: Boolean, default: true },
    isOnVacation: { type: Boolean, default: false },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] }, // [longitude, latitude]
    }
  },
  { timestamps: true }
);

UserSchema.index({ location: '2dsphere' });

// Pre-save hook to hash password before saving
UserSchema.pre('save', async function () {
  if (!this.isModified('password') || !this.password) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password as string, salt);
});

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
