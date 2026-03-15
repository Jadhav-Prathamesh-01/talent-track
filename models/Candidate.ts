import mongoose, { Schema, models } from 'mongoose';

const candidateSchema = new Schema(
  {
    candidateName: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    mobileNumber: {
      type: String,
      required: true,
    },
    emailId: {
      type: String,
      required: true,
    },
    qualification: {
      type: String,
      required: true,
    },
    currentCompany: {
      type: String,
      required: false,
    },
    interviewDate: {
      type: Date,
      required: true,
    },
    currentCTC: {
      type: Number,
      required: false,
    },
    expectedCTC: {
      type: Number,
      required: true,
    },
    registrationFee: {
      type: Number,
      required: true,
    },
    employeeName: {
      type: String,
      required: true,
    },
    collegeAgencySource: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Candidate = models.Candidate || mongoose.model('Candidate', candidateSchema);

export default Candidate;
