// client/src/pages/HowToUse.jsx
import React from 'react';
import { motion } from 'framer-motion';

// Icons
import {
  BookOpenIcon,
  ShoppingBagIcon,
  UserGroupIcon,
  CogIcon,
  DocumentTextIcon,
  ShieldCheckIcon,
  ChatBubbleLeftIcon,
  DevicePhoneMobileIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

const HowToUse = () => {
  const sections = [
    {
      icon: <ShoppingBagIcon className="h-12 w-12 text-blue-600" />,
      title: 'Exploring Projects',
      steps: [
        {
          number: 1,
          title: 'Browse Our Collection',
          description: 'Visit the Projects page to see all available software solutions. Use filters to find projects by category, price, or technology stack.'
        },
        {
          number: 2,
          title: 'View Project Details',
          description: 'Click on any project card to see detailed information including features, technology stack, demo links, and pricing.'
        },
        {
          number: 3,
          title: 'Check Reviews and Ratings',
          description: 'Read user reviews and check ratings to make informed decisions about which projects best suit your needs.'
        }
      ]
    },
    {
      icon: <ShieldCheckIcon className="h-12 w-12 text-green-600" />,
      title: 'Purchasing Projects',
      steps: [
        {
          number: 1,
          title: 'Create an Account',
          description: 'Sign up for a free account to access our marketplace. Registration is quick and secure.'
        },
        {
          number: 2,
          title: 'Add to Cart',
          description: 'Click "Buy Now" on any project you wish to purchase. You can also add projects to your wishlist for later.'
        },
        {
          number: 3,
          title: 'Complete Purchase',
          description: 'Proceed to checkout and complete your payment securely. You will receive download links immediately after purchase.'
        }
      ]
    },
    {
      icon: <UserGroupIcon className="h-12 w-12 text-purple-600" />,
      title: 'Custom Development',
      steps: [
        {
          number: 1,
          title: 'Submit Requirements',
          description: 'Fill out the custom project form with your detailed requirements, budget, and timeline expectations.'
        },
        {
          number: 2,
          title: 'Schedule Consultation',
          description: 'Our team will contact you within 24 hours to schedule a consultation call to discuss your project in detail.'
        },
        {
          number: 3,
          title: 'Get Proposal',
          description: 'Receive a comprehensive proposal with project scope, timeline, and cost breakdown for your approval.'
        }
      ]
    },
    {
      icon: <ChatBubbleLeftIcon className="h-12 w-12 text-yellow-600" />,
      title: 'Contacting Team',
      steps: [
        {
          number: 1,
          title: 'Use Contact Form',
          description: 'For general inquiries, use the contact form available on our website. We respond within 24 hours.'
        },
        {
          number: 2,
          title: 'Live Chat Support',
          description: 'Connect with our support team through live chat during business hours for immediate assistance.'
        },
        {
          number: 3,
          title: 'Email Communication',
          description: 'For detailed discussions, email us at support@blitzs.com with your questions or concerns.'
        }
      ]
    },
    {
      icon: <CogIcon className="h-12 w-12 text-red-600" />,
      title: 'Using Dashboards',
      steps: [
        {
          number: 1,
          title: 'Access Your Dashboard',
          description: 'After logging in, navigate to your personal dashboard to manage your projects, purchases, and account settings.'
        },
        {
          number: 2,
          title: 'Manage Purchases',
          description: 'View all your purchased projects, download links, license keys, and support tickets in one convenient location.'
        },
        {
          number: 3,
          title: 'Update Profile',
          description: 'Keep your profile information up to date and manage your notification preferences for optimal experience.'
        }
      ]
    }
  ];

  const tips = [
    'Always read project documentation before making a purchase',
    'Check system requirements to ensure compatibility',
    'Join our newsletter for exclusive discounts and updates',
    'Participate in our community forums for support and networking',
    'Contact us for bulk licensing options for teams',
    'Take advantage of our free technical consultation services'
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            How to Use Blitzs
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A comprehensive guide to help you make the most of our platform and services.
            Whether you're looking for ready-made projects or custom development, we've got you covered.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="space-y-16">
          {sections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
            >
              <div className="flex items-center space-x-4 mb-8">
                <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                  {section.icon}
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                    {section.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 mt-2">
                    Follow these steps to get the most out of this feature
                  </p>
                </div>
              </div>

              <div className="grid gap-8">
                {section.steps.map((step, stepIndex) => (
                  <div key={step.number} className="flex space-x-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8">
                    <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white font-bold text-lg">
                      {step.number}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white"
        >
          <div className="flex items-center space-x-4 mb-8">
            <AcademicCapIcon className="h-10 w-10" />
            <div>
              <h2 className="text-3xl font-bold">Pro Tips for Success</h2>
              <p className="mt-2 opacity-90">Maximize your experience with these expert recommendations</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {tips.map((tip, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-6 h-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center mt-0.5">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8.586 12.586l7.414-7.414a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-sm">{tip}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Find answers to common questions about our platform and services
            </p>
          </div>

          <div className="grid gap-6">
            {[
              {
                question: 'How do I get support for purchased projects?',
                answer: 'All purchased projects come with 30 days of free technical support. You can access support through your dashboard or by emailing support@blitzs.com.'
              },
              {
                question: 'Can I get a refund if I\'m not satisfied?',
                answer: 'We offer a 14-day money-back guarantee on all projects. If you\'re not satisfied, contact our support team for a full refund.'
              },
              {
                question: 'Do you offer customization for existing projects?',
                answer: 'Yes! We can customize any of our existing projects to meet your specific requirements. Contact us for a quote.'
              },
              {
                question: 'What payment methods do you accept?',
                answer: 'We accept all major credit cards, PayPal, and cryptocurrency payments for your convenience.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-20 text-center"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 shadow-sm">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Whether you need a ready-made solution or want to build something custom,
              Blitzs is here to help you succeed.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/projects"
                className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 transform hover:scale-105"
              >
                <ShoppingBagIcon className="h-5 w-5 mr-2" />
                Browse Projects
              </a>
              <a
                href="/custom-project"
                className="inline-flex items-center px-8 py-4 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-200"
              >
                <UserGroupIcon className="h-5 w-5 mr-2" />
                Request Custom Project
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HowToUse;