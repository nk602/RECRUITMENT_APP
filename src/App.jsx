import React, { useEffect, useMemo, useState } from 'react';

const API_BASE_URL = 'http://localhost:5000/api';

const Logo = () => {
  return (
    <div className="logo">
      naukri
      <span className="dot"></span>
    </div>
  );
};

const JobPostForm = ({ onSubmit, onClose, isSubmitting }) => {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    tags: '',
    type: 'Full time',
    salary: '',
    exp: '',
    description: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const jobData = {
      ...formData,
      tags: formData.tags.split(',').map((tag) => tag.trim()).filter((tag) => tag),
    };
    await onSubmit(jobData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Post a New Job</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit} className="job-form">
          <div className="form-group">
            <label>Job Title *</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Company *</label>
              <input type="text" name="company" value={formData.company} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Location *</label>
              <input type="text" name="location" value={formData.location} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Job Type *</label>
              <select name="type" value={formData.type} onChange={handleChange} required>
                <option>Full time</option>
                <option>Part time</option>
                <option>Remote</option>
                <option>Contract</option>
              </select>
            </div>
            <div className="form-group">
              <label>Salary Range *</label>
              <input type="text" name="salary" placeholder="e.g. ₹25L - ₹35L" value={formData.salary} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Experience Required *</label>
              <input type="text" name="exp" placeholder="e.g. 4-6 yrs" value={formData.exp} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Skills/Tags</label>
              <input type="text" name="tags" placeholder="e.g. React, Node.js, MongoDB" value={formData.tags} onChange={handleChange} />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows="4"></textarea>
          </div>

          <div className="form-actions">
            <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn primary" disabled={isSubmitting}>
              {isSubmitting ? 'Posting...' : 'Post Job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const LoginModal = ({ onClose, onSwitchToRegister }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        // Store token in localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        alert(data.message);
        onClose();
        // You could also update global state here
      } else {
        setError(data.message);
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Welcome Back</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Username or Email</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username or email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" /> Remember me
            </label>
            <a href="#" className="forgot-link">Forgot password?</a>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <button type="submit" className="btn primary full" disabled={isLoading}>
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>

          <div className="auth-footer">
            <p>Don't have an account? <button type="button" className="link-btn" onClick={onSwitchToRegister}>Sign up</button></p>
          </div>
        </form>
      </div>
    </div>
  );
};

const RegisterModal = ({ onClose, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    if (!formData.agreeToTerms) {
      setError('Please agree to the terms and conditions!');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long!');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          username: formData.username,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Store token in localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        alert(data.message);
        onClose();
        // You could also update global state here
      } else {
        setError(data.message);
      }
    } catch (error) {
      console.error('Registration error:', error);
      setError('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content register-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create Account</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="John"
                required
              />
            </div>
            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Doe"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john.doe@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="johndoe123"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                required
              />
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                required
              />
              I agree to the <a href="#" className="terms-link">Terms of Service</a> and <a href="#" className="terms-link">Privacy Policy</a>
            </label>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <button type="submit" className="btn primary full" disabled={isLoading}>
            {isLoading ? 'Creating account...' : 'Create Account'}
          </button>

          <div className="auth-footer">
            <p>Already have an account? <button type="button" className="link-btn" onClick={onSwitchToLogin}>Sign in</button></p>
          </div>
        </form>
      </div>
    </div>
  );
};

const ServicesModal = ({ onClose }) => {
  const services = [
    {
      title: 'Resume Writing',
      description: 'Professional resume writing and optimization services to help you stand out.',
      icon: '📄',
      price: '₹2,999'
    },
    {
      title: 'Career Counseling',
      description: 'One-on-one career guidance and job search strategy sessions.',
      icon: '🎯',
      price: '₹1,499'
    },
    {
      title: 'Interview Preparation',
      description: 'Mock interviews and preparation sessions for your dream job.',
      icon: '💼',
      price: '₹999'
    },
    {
      title: 'LinkedIn Optimization',
      description: 'Professional LinkedIn profile enhancement and networking tips.',
      icon: '🔗',
      price: '₹1,999'
    },
    {
      title: 'Skill Assessment',
      description: 'Comprehensive skill evaluation and development roadmap.',
      icon: '📊',
      price: '₹799'
    },
    {
      title: 'Job Application Support',
      description: 'End-to-end support for job applications and follow-ups.',
      icon: '📧',
      price: '₹599'
    }
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content services-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Professional Services</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-footer">
                  <span className="service-price">{service.price}</span>
                  <button className="btn primary small">Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="services-footer">
          <p className="services-note">
            💡 All services include a 30-day satisfaction guarantee
          </p>
        </div>
      </div>
    </div>
  );
};

const ResumeUploadForm = ({ onSubmit, onClose, isUploading }) => {
  const [file, setFile] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0] || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert('Please choose a resume file first.');
      return;
    }

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('name', name);
    formData.append('email', email);

    await onSubmit(formData);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Upload Your Resume</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit} className="job-form">
          <div className="form-group">
            <label>Your Name</label>
            <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label>Resume File</label>
            <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
            {file && <span className="file-meta">Selected: {file.name}</span>}
          </div>
          <div className="form-actions">
            <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn primary" disabled={isUploading}>
              {isUploading ? 'Uploading...' : 'Upload Resume'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const categories = [
  { title: 'Engineering', roles: 820 },
  { title: 'Product', roles: 210 },
  { title: 'Data & AI', roles: 165 },
  { title: 'Design', roles: 140 },
  { title: 'Sales & Marketing', roles: 310 },
  { title: 'People & Ops', roles: 120 },
];

const companies = [
  { name: 'Naukari Plus', jobs: 45, logo: '🏢' },
  { name: 'FinNest', jobs: 32, logo: '💰' },
  { name: 'SkyStack', jobs: 28, logo: '☁️' },
  { name: 'BrightHire', jobs: 24, logo: '✨' },
  { name: 'CloudTech', jobs: 19, logo: '🔧' },
  { name: 'DataFlow', jobs: 16, logo: '📊' },
];

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [experience, setExperience] = useState('');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState('');
  const [showPostForm, setShowPostForm] = useState(false);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [showServicesModal, setShowServicesModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch jobs from backend
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const queryParams = new URLSearchParams();
        if (keyword) queryParams.append('keyword', keyword);
        if (location) queryParams.append('location', location);
        if (experience) queryParams.append('experience', experience);
        
        const response = await fetch(`${API_BASE_URL}/jobs?${queryParams.toString()}`);
        if (!response.ok) throw new Error('Failed to fetch jobs');
        
        const data = await response.json();
        setJobs(data.data || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching jobs:', err);
        setError(err.message);
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };

    // Debounce the fetch to avoid too many requests
    const timer = setTimeout(fetchJobs, 300);
    return () => clearTimeout(timer);
  }, [keyword, location, experience]);

  // Client-side filtering for remote only and company
  const filteredJobs = useMemo(() => {
    let filtered = jobs;

    // Filter by company if selected
    if (selectedCompany) {
      filtered = filtered.filter((job) => job.company === selectedCompany);
    }

    // Filter by remote only
    if (remoteOnly) {
      filtered = filtered.filter((job) => job.location.toLowerCase().includes('remote'));
    }

    return filtered;
  }, [jobs, remoteOnly, selectedCompany]);

  // Handle job posting
  const handlePostJob = async (jobData) => {
    try {
      setIsSubmitting(true);
      const response = await fetch(`${API_BASE_URL}/jobs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jobData),
      });
      
      if (!response.ok) throw new Error('Failed to post job');
      
      await response.json();
      setSuccessMessage(`Job "${jobData.title}" posted successfully!`);
      setShowPostForm(false);
      
      // Refresh jobs list
      setTimeout(() => {
        setKeyword('');
        setLocation('');
        setExperience('');
        setSuccessMessage('');
      }, 2000);
      
      // Refetch jobs
      fetchJobs();
    } catch (err) {
      alert('Error posting job: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResumeUpload = async (formData) => {
    try {
      setIsUploading(true);
      const response = await fetch(`${API_BASE_URL}/resumes`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.message || 'Failed to upload resume');
      }

      const result = await response.json();
      setSuccessMessage(`Resume uploaded successfully!`);
      setShowUploadForm(false);
      setTimeout(() => setSuccessMessage(''), 3000);
      return result;
    } catch (err) {
      alert('Error uploading resume: ' + err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const fetchJobs = async () => {
    try {
      const queryParams = new URLSearchParams();
      if (keyword) queryParams.append('keyword', keyword);
      if (location) queryParams.append('location', location);
      if (experience) queryParams.append('experience', experience);
      
      const response = await fetch(`${API_BASE_URL}/jobs?${queryParams.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch jobs');
      
      const data = await response.json();
      setJobs(data.data || []);
    } catch (err) {
      console.error('Error fetching jobs:', err);
    }
  };

  return (
    <div className="page">
      {successMessage && <div className="success-banner">{successMessage}</div>}
      <nav className="topbar">
        <Logo />
        <div className="top-links">
          <button className="link ghost">Jobs</button>
          <button className="link ghost">Companies</button>
          <button className="link ghost" onClick={() => setShowServicesModal(true)}>Services</button>
          <button className="link ghost" onClick={() => setShowLoginModal(true)}>Login</button>
          <button className="btn primary small" onClick={() => setShowRegisterModal(true)}>Register for free</button>
        </div>
      </nav>

      <header className="hero">
        <div className="pill">Job portal template · Naukari+</div>
        <h1>Find work that moves your career forward.</h1>
        <p className="lead">
          Inspired by the Naukri experience: fast search, crisp filters, and action-first cards. Swap in your data or
          connect an ATS feed.
        </p>
        <div className="cta-row">
          <button className="btn primary" onClick={() => setShowUploadForm(true)}>Upload resume</button>
          <button className="btn ghost" onClick={() => setShowPostForm(true)}>Post a job</button>
        </div>
        <div className="stats">
          <div>
            <span className="stat-number">75k+</span>
            <span className="stat-label">Active listings</span>
          </div>
          <div>
            <span className="stat-number">12k</span>
            <span className="stat-label">Hiring companies</span>
          </div>
          <div>
            <span className="stat-number">48 hrs</span>
            <span className="stat-label">Avg. response</span>
          </div>
        </div>
      </header>

      <div className="search-header">
        <h2>Find Your Dream Job</h2>
        <p>Use filters to narrow down the perfect opportunity</p>
      </div>

      <section className="search-card">
        <div className="field">
          <label>What?</label>
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="e.g. React developer, product manager"
          />
        </div>
        <div className="field">
          <label>Where?</label>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City, state, remote"
          />
        </div>
        <div className="field">
          <label>Experience</label>
          <input
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            placeholder="e.g. 3-5 yrs"
          />
        </div>
        <div className="field checkbox">
          <input id="remote" type="checkbox" checked={remoteOnly} onChange={(e) => setRemoteOnly(e.target.checked)} />
          <label htmlFor="remote">Remote only</label>
        </div>
        <button className="btn primary search-btn">Search</button>
      </section>

      <section className="layout">
        <div className="jobs">
          <div className="section-header">
            <h2>Featured jobs</h2>
            <span className="muted">{filteredJobs.length} openings</span>
          </div>
          <div className="job-grid">
            {loading && <p className="loading-text">Loading jobs...</p>}
            {error && <p className="error-text">Error: {error}</p>}
            {!loading && !error && filteredJobs.length === 0 && (
              <p className="empty-text">No jobs found. Try adjusting your filters.</p>
            )}
            {!loading && !error && filteredJobs.map((job) => (
              <article key={job._id} className="job-card">
                <div className="job-meta">
                  <p className="eyebrow">{job.company}</p>
                  <h3>{job.title}</h3>
                  <p className="muted">
                    {job.location} • {job.type} • {job.exp} • {job.salary}
                  </p>
                </div>
                <div className="tags">
                  {job.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="card-footer">
                  <span className="muted">{job.posted}</span>
                  <div className="cta-inline">
                    <button className="btn ghost small">Save</button>
                    <button className="btn primary small">Apply</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="panel">
          <div className="panel-header">
            <div>
              <h3>Top Companies</h3>
              <p className="muted">
                {selectedCompany ? `Showing jobs from ${selectedCompany}` : 'Leading employers on Naukari+'}
              </p>
            </div>
            {selectedCompany && (
              <button
                className="clear-filter-btn"
                onClick={() => setSelectedCompany('')}
                title="Clear company filter"
              >
                ✕
              </button>
            )}
          </div>
          <div className="company-grid">
            {companies.map((company) => (
              <div
                key={company.name}
                className={`company-card ${selectedCompany === company.name ? 'selected' : ''}`}
                onClick={() => setSelectedCompany(selectedCompany === company.name ? '' : company.name)}
              >
                <div className="company-logo">
                  {company.logo}
                </div>
                <div className="company-info">
                  <p className="company-name">{company.name}</p>
                  <p className="company-jobs">{company.jobs} jobs</p>
                </div>
                <span className="arrow">{selectedCompany === company.name ? '✓' : '→'}</span>
              </div>
            ))}
          </div>

          <div className="panel-cta">
            <h4>Recruiters on Naukari+</h4>
            <p className="muted">Launch a branded page, receive verified resumes, and manage pipelines with ease.</p>
            <button className="btn primary full">Book a demo</button>
          </div>
        </aside>
      </section>
      {showPostForm && (
        <JobPostForm
          onSubmit={handlePostJob}
          onClose={() => setShowPostForm(false)}
          isSubmitting={isSubmitting}
        />
      )}
      {showUploadForm && (
        <ResumeUploadForm
          onSubmit={handleResumeUpload}
          onClose={() => setShowUploadForm(false)}
          isUploading={isUploading}
        />
      )}
      {showServicesModal && (
        <ServicesModal
          onClose={() => setShowServicesModal(false)}
        />
      )}
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onSwitchToRegister={() => {
            setShowLoginModal(false);
            setShowRegisterModal(true);
          }}
        />
      )}
      {showRegisterModal && (
        <RegisterModal
          onClose={() => setShowRegisterModal(false)}
          onSwitchToLogin={() => {
            setShowRegisterModal(false);
            setShowLoginModal(true);
          }}
        />
      )}
    </div>
  );
}

export default App;
