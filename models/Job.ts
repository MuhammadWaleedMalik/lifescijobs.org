import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema(
  {
    jobName: { type: String, required: true },
    description: { type: String, required: true },
    workingHours: { type: String, required: true },
    salaryDescription: { type: String, required: true },
    companyName: { type: String, required: true },
    experienceRequired: { type: String, required: true },
    employerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { 
      type: String, 
      enum: ['Pending Approval', 'Approved', 'Closed'], 
      default: 'Pending Approval' 
    },
  },
  { timestamps: true }
);

export default mongoose.models.Job || mongoose.model('Job', JobSchema);
