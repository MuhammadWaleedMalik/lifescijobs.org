import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    role: { type: String, enum: ['Admin', 'Employer', 'JobSeeker'], required: true },
    status: { type: String, enum: ['Active', 'Temporarily Banned', 'Deleted'], default: 'Active' },
    
    // Seeker specific fields
    name: { type: String },
    description: { type: String },
    experience: { type: String },
    profession: { type: String },
    
    // Employer specific fields
    companyName: { type: String },
    companyDescription: { type: String },
    memberName: { type: String },
    memberDescription: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model('User', UserSchema);
