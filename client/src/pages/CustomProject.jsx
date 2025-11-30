// client/src/pages/CustomProject.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

// Components
import { clientRequestsAPI } from '../services/api';

// Icons
import {
  BriefcaseIcon,
  ChatBubbleLeftIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  LightBulbIcon,
  CogIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline';

const CustomProject = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    budget: '',
    projectRequirements: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.budget || !formData.projectRequirements) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    try {
      setLoading(true);
      const response = await clientRequestsAPI.create(formData);
      
      if (response.data.success) {
        setSubmitted(true);
        toast.success('Your request has been submitted successfully!');
      } else {
        toast.error(response.data.message || 'Failed to submit request');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit request');
    } finally {
      setLoading(false);
    }
  };

  const budgetOptions = [
    '< $1000',
    '$1000 - $5000',
    '$5000 - $10000',
    '$10000 - $50000',
    '> $50000'
  ];

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center"
          >
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircleIcon className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Request Submitted Successfully!
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Thank you for your interest in our custom development services. 
              Team Blitzs will schedule a meeting to understand your requirements 
              and provide you with the best solution for your project.
            </p>
            
            <div className="bg-blue-50 dark:bg-blue-900 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-4">Next Steps:</h3>
              <ul className="text-blue-800 dark:text-blue-200 space-y-2 text-left">
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                  We'll review your requirements
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                  Schedule a consultation call
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                  Provide project proposal and timeline
                </li>
                <li className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                  Begin development upon approval
                </li>
              </ul>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                <RocketLaunchIcon className="h-5 w-5 mr-2" />
                Back to Home
              </a>
              <a
                href="/projects"
                className="inline-flex items-center px-6 py-3 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200"
              >
                <BriefcaseIcon className="h-5 w-5 mr-2" />
                Browse Projects
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Custom Software Development
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Need something unique? We specialize in creating custom software solutions 
            tailored to your specific business needs and requirements.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Get Your Free Quote
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Enter your email address"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label htmlFor="budget" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Budget Range *
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">Select your budget range</option>
                  {budgetOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="projectRequirements" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Project Requirements *
                </label>
                <textarea
                  id="projectRequirements"
                  name="projectRequirements"
                  value={formData.projectRequirements}
                  onChange={handleInputChange}
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                  placeholder="Please describe your project requirements in detail. Include features, functionality, target audience, and any other relevant information."
                />
              </div>

              <div className="text-sm text-gray-500 dark:text-gray-400">
                By submitting this form, you agree to our terms and conditions. We'll get back to you within 24 hours.
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center px-6 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 transform hover:scale-105"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <ChatBubbleLeftIcon className="h-5 w-5 mr-2" />
                    Submit Request
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Why Choose Our Custom Development?
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                We bring your ideas to life with cutting-edge technology and industry best practices.
                Our team of expert developers ensures your project is delivered on time and within budget.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  icon: <LightBulbIcon className="h-8 w-8 text-yellow-600" />,
                  title: 'Innovation First',
                  description: 'We stay ahead of technology trends to deliver innovative solutions that give you a competitive edge.'
                },
                {
                  icon: <CogIcon className="h-8 w-8 text-blue-600" />,
                  title: 'Tailored Solutions',
                  description: 'Every project is custom-built to meet your specific business requirements and goals.'
                },
                {
                  icon: <CalendarIcon className="h-8 w-8 text-green-600" />,
                  title: 'On-Time Delivery',
                  description: 'We follow agile methodologies to ensure timely delivery without compromising on quality.'
                },
                {
                  icon: <CurrencyDollarIcon className="h-8 w-8 text-purple-600" />,
                  title: 'Competitive Pricing',
                  description: 'Transparent pricing with no hidden costs. We work within your budget constraints.'
                }
              ].map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4 bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
                  <div className="flex-shrink-0">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Info */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
              <h3 className="text-xl font-semibold mb-4">Still Have Questions?</h3>
              <p className="mb-6 opacity-90">
                Our team is ready to help you with any questions or concerns you might have.
              </p>
              <div className="space-y-2">
                <p className="flex items-center">
                  <ChatBubbleLeftIcon className="h-5 w-5 mr-2" />
                  Chat with us live
                </p>
                <p className="flex items-center">
                  <CalendarIcon className="h-5 w-5 mr-2" />
                  Schedule a call
                </p>
                <p className="flex items-center">
                  <BriefcaseIcon className="h-5 w-5 mr-2" />
                  Get a detailed proposal
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CustomProject;