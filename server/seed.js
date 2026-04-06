import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Job from './models/Job.js';

dotenv.config();

const seedJobs = [
  {
    title: 'Senior Frontend Engineer',
    company: 'Naukari Plus',
    location: 'Bengaluru · Hybrid',
    tags: ['React', 'TypeScript', 'Design System'],
    type: 'Full time',
    salary: '₹28L - ₹36L',
    exp: '5-8 yrs',
    posted: 'Today',
    description: 'Join our team to build scalable frontend solutions with React and TypeScript.',
  },
  {
    title: 'Product Manager',
    company: 'FinNest',
    location: 'Mumbai · On-site',
    tags: ['Fintech', 'Roadmapping', 'Analytics'],
    type: 'Full time',
    salary: '₹30L - ₹40L',
    exp: '6-10 yrs',
    posted: '1 day ago',
    description: 'Lead product strategy for fintech solutions. Experience with analytics and roadmapping required.',
  },
  {
    title: 'Data Engineer',
    company: 'SkyStack',
    location: 'Remote (India)',
    tags: ['Python', 'Airflow', 'Snowflake'],
    type: 'Remote',
    salary: '₹24L - ₹32L',
    exp: '4-7 yrs',
    posted: '3 days ago',
    description: 'Build data pipelines using Python and Airflow. Work with Snowflake for data warehousing.',
  },
  {
    title: 'Talent Acquisition Lead',
    company: 'Naukari Plus',
    location: 'Gurugram · Hybrid',
    tags: ['Hiring', 'Stakeholder Mgmt', 'ATS'],
    type: 'Full time',
    salary: '₹18L - ₹24L',
    exp: '5-7 yrs',
    posted: 'This week',
    description: 'Manage recruitment strategy and build talent pipelines for multiple departments.',
  },
  {
    title: 'QA Automation Lead',
    company: 'BrightHire',
    location: 'Pune · Hybrid',
    tags: ['Playwright', 'CI/CD', 'Leadership'],
    type: 'Full time',
    salary: '₹22L - ₹28L',
    exp: '6-9 yrs',
    posted: '5 days ago',
    description: 'Lead QA automation initiatives using Playwright. Set up CI/CD pipelines.',
  },
  {
    title: 'Backend Developer',
    company: 'CloudTech',
    location: 'Bangalore · Remote',
    tags: ['Node.js', 'MongoDB', 'AWS'],
    type: 'Full time',
    salary: '₹25L - ₹35L',
    exp: '4-6 yrs',
    posted: '2 days ago',
    description: 'Develop scalable backend services using Node.js and MongoDB. AWS experience preferred.',
  },
];

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/recruitment';
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

const seed = async () => {
  try {
    await connectDB();
    
    // Clear existing jobs
    await Job.deleteMany({});
    console.log('Cleared existing jobs');

    // Insert seed jobs
    const result = await Job.insertMany(seedJobs);
    console.log(`Inserted ${result.length} jobs successfully`);
    
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seed();
