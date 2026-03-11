import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSend, FiCheckCircle, FiUser, FiMail, FiPhone, FiFileText } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { designTypes, fabricTypes, sizes, budgetRanges, referenceStyles } from '../data/sampleData';
import { saveOrder } from '../services/sheetService';
import './DesignRequest.css';

const DesignRequest = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    designType: '',
    fabric: '',
    colorPreference: '',
    size: '',
    budget: '',
    deadline: '',
    description: '',
    referenceStyle: '',
    measurements: '',
    urgency: 'Normal',
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateStep = (step) => {
    switch (step) {
      case 1:
        if (!formData.customerName.trim()) {
          toast.error('Please enter your full name');
          return false;
        }
        if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
          toast.error('Please enter a valid email address');
          return false;
        }
        if (!formData.phone.trim()) {
          toast.error('Please enter your phone number');
          return false;
        }
        return true;
      case 2:
        if (!formData.designType) {
          toast.error('Please select a design type');
          return false;
        }
        if (!formData.fabric) {
          toast.error('Please select a fabric type');
          return false;
        }
        return true;
      case 3:
        if (!formData.description.trim()) {
          toast.error('Please describe your design vision');
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    try {
      const order = await saveOrder(formData);
      toast.success(`Design request submitted! Order ID: ${order.id}`, { duration: 5000 });
      
      // Reset form
      setFormData({
        customerName: '', email: '', phone: '', designType: '', fabric: '',
        colorPreference: '', size: '', budget: '', deadline: '', description: '',
        referenceStyle: '', measurements: '', urgency: 'Normal',
      });
      setCurrentStep(1);
      
      // Navigate to dashboard after a short delay
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { num: 1, label: 'Personal Info', icon: <FiUser /> },
    { num: 2, label: 'Design Details', icon: <FiFileText /> },
    { num: 3, label: 'Final Details', icon: <FiSend /> },
  ];

  return (
    <div className="design-request" id="design-request-page">
      <div className="design-request__bg-glow"></div>
      
      <div className="container">
        <div className="section-header animate-fade-in-up">
          <span className="section-subtitle">Start Creating</span>
          <div className="accent-line"></div>
          <h1 className="section-title">Design Request Form</h1>
          <p className="design-request__intro">
            Tell us about your dream outfit. Fill in the details below and our 
            expert designers will craft something extraordinary for you.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="design-request__steps animate-fade-in-up delay-1">
          {steps.map((step, i) => (
            <div key={step.num} className="design-request__step-wrapper">
              <div
                className={`design-request__step-item ${
                  currentStep === step.num ? 'design-request__step-item--active' : ''
                } ${currentStep > step.num ? 'design-request__step-item--done' : ''}`}
                onClick={() => currentStep > step.num && setCurrentStep(step.num)}
              >
                <div className="design-request__step-circle">
                  {currentStep > step.num ? <FiCheckCircle /> : step.icon}
                </div>
                <span className="design-request__step-label">{step.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`design-request__step-connector ${currentStep > step.num ? 'design-request__step-connector--active' : ''}`}></div>
              )}
            </div>
          ))}
        </div>

        {/* Form */}
        <form className="design-request__form glass-card animate-fade-in-up delay-2" onSubmit={handleSubmit} id="design-request-form">
          
          {/* Step 1 — Personal Info */}
          {currentStep === 1 && (
            <div className="design-request__form-step animate-fade-in">
              <h2 className="design-request__form-title">
                <FiUser /> Personal Information
              </h2>
              <p className="design-request__form-desc">
                We&apos;ll use this to contact you about your design.
              </p>

              <div className="design-request__form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="customerName">Full Name *</label>
                  <input
                    className="form-input"
                    type="text"
                    id="customerName"
                    name="customerName"
                    placeholder="e.g. Priya Sharma"
                    value={formData.customerName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address *</label>
                  <input
                    className="form-input"
                    type="email"
                    id="email"
                    name="email"
                    placeholder="e.g. priya@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Phone Number *</label>
                  <input
                    className="form-input"
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2 — Design Details */}
          {currentStep === 2 && (
            <div className="design-request__form-step animate-fade-in">
              <h2 className="design-request__form-title">
                <FiFileText /> Design Details
              </h2>
              <p className="design-request__form-desc">
                Tell us what you&apos;d like us to create.
              </p>

              <div className="design-request__form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="designType">Design Type *</label>
                  <select
                    className="form-select"
                    id="designType"
                    name="designType"
                    value={formData.designType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a design type</option>
                    {designTypes.map(d => (
                      <option key={d.value} value={d.value}>{d.label}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="fabric">Fabric Preference *</label>
                  <select
                    className="form-select"
                    id="fabric"
                    name="fabric"
                    value={formData.fabric}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select fabric type</option>
                    {fabricTypes.map(f => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="colorPreference">Color Preference</label>
                  <input
                    className="form-input"
                    type="text"
                    id="colorPreference"
                    name="colorPreference"
                    placeholder="e.g. Royal Blue, Maroon & Gold"
                    value={formData.colorPreference}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="size">Size</label>
                  <select
                    className="form-select"
                    id="size"
                    name="size"
                    value={formData.size}
                    onChange={handleChange}
                  >
                    <option value="">Select size</option>
                    {sizes.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="budget">Budget Range</label>
                  <select
                    className="form-select"
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                  >
                    <option value="">Select budget range</option>
                    {budgetRanges.map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="referenceStyle">Reference Style</label>
                  <select
                    className="form-select"
                    id="referenceStyle"
                    name="referenceStyle"
                    value={formData.referenceStyle}
                    onChange={handleChange}
                  >
                    <option value="">Select style reference</option>
                    {referenceStyles.map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 3 — Final Details */}
          {currentStep === 3 && (
            <div className="design-request__form-step animate-fade-in">
              <h2 className="design-request__form-title">
                <FiSend /> Final Details
              </h2>
              <p className="design-request__form-desc">
                Add any additional details to help us understand your vision.
              </p>

              <div className="design-request__form-grid design-request__form-grid--single">
                <div className="form-group">
                  <label className="form-label" htmlFor="description">Design Description *</label>
                  <textarea
                    className="form-textarea"
                    id="description"
                    name="description"
                    placeholder="Describe your dream design in detail — embroidery preferences, neckline style, sleeve length, special embellishments, etc."
                    value={formData.description}
                    onChange={handleChange}
                    rows={5}
                    required
                  ></textarea>
                </div>

                <div className="design-request__form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="deadline">Desired Deadline</label>
                    <input
                      className="form-input"
                      type="date"
                      id="deadline"
                      name="deadline"
                      value={formData.deadline}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="urgency">Urgency</label>
                    <select
                      className="form-select"
                      id="urgency"
                      name="urgency"
                      value={formData.urgency}
                      onChange={handleChange}
                    >
                      <option value="Normal">Normal</option>
                      <option value="Urgent">Urgent (+20% charge)</option>
                      <option value="Express">Express (+40% charge)</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="measurements">Custom Measurements (Optional)</label>
                  <textarea
                    className="form-textarea"
                    id="measurements"
                    name="measurements"
                    placeholder="Bust: 36&quot;, Waist: 28&quot;, Hip: 38&quot;, Length: 42&quot;, Shoulder: 14&quot; ..."
                    value={formData.measurements}
                    onChange={handleChange}
                    rows={3}
                  ></textarea>
                </div>
              </div>
            </div>
          )}

          {/* Form Navigation */}
          <div className="design-request__form-nav">
            {currentStep > 1 && (
              <button type="button" className="btn btn-outline" onClick={prevStep} id="btn-prev-step">
                ← Previous
              </button>
            )}
            <div className="design-request__form-nav-spacer"></div>
            {currentStep < 3 ? (
              <button type="button" className="btn btn-primary" onClick={nextStep} id="btn-next-step">
                Next Step →
              </button>
            ) : (
              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={isSubmitting}
                id="btn-submit-design"
              >
                {isSubmitting ? (
                  <>
                    <span className="design-request__spinner"></span>
                    Submitting...
                  </>
                ) : (
                  <>
                    <FiSend /> Submit Design Request
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default DesignRequest;
