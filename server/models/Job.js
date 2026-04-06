import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    company: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
    },
    tags: [String],
    type: {
      type: String,
      enum: ['Full time', 'Part time', 'Remote', 'Contract'],
      default: 'Full time',
    },
    salary: {
      type: String,
      required: true,
    },
    exp: {
      type: String,
      required: true,
    },
    posted: {
      type: String,
      default: 'Today',
    },
    description: {
      type: String,
      default: '',
    },
    company_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
    },
  },
  { timestamps: true }
);

const Job = mongoose.model('Job', jobSchema);
export default Job;
