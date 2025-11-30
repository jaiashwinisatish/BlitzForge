// client/src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

// Components
import ProjectCard from '../components/Projects/ProjectCard';
import { projectsAPI } from '../services/api';

// Icons
import {
  CodeBracketIcon,
  RocketLaunchIcon,
  UsersIcon,
  ShieldCheckIcon,
  Cog6ToothIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';

const Home = () => {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProjects = async () => {
      try {
        setLoading(true);
        // Mock data for development
        const mockProjects = [
          {
            id: 1,
            title: 'E-commerce Website',
            description: 'A modern e-commerce platform with React and Node.js',
            category: 'Web Development',
            price: 99.99,
            image: 'https://via.placeholder.com/300x200?text=E-commerce+Website'
          },
          {
            id: 2,
            title: 'Mobile App UI Kit',
            description: 'Beautiful UI components for mobile applications',
            category: 'Mobile',
            price: 49.99,
            image: 'https://via.placeholder.com/300x200?text=Mobile+App+UI+Kit'
          },
          {
            id: 3,
            title: 'Admin Dashboard',
            description: 'Responsive admin dashboard with React and Tailwind CSS',
            category: 'Dashboard',
            price: 79.99,
            image: 'https://via.placeholder.com/300x200?text=Admin+Dashboard'
          }
        ];
        
        // Use mock data if backend is not available
        try {
          const response = await projectsAPI.getFeatured();
          if (response.data.success) {
            setFeaturedProjects(response.data.data);
          }
        } catch (error) {
          console.error('Failed to fetch projects, using mock data:', error);
          setFeaturedProjects(mockProjects);
        }
      } catch (error) {
        toast.error('Failed to load featured projects');
        console.error('Error fetching featured projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProjects();
  }, []);

  const services = [
    {
      icon: <CodeIcon className="h-12 w-12 text-blue-600" />,
      title: 'Ready-made Projects',
      description: 'High-quality, production-ready software projects across various domains. All projects come with complete source code, documentation, and support.',
      features: ['Complete Source Code', 'Detailed Documentation', 'Technical Support', 'Regular Updates']
    },
    {
      icon: <UsersIcon className="h-12 w-12 text-purple-600" />,
      title: 'Custom Software Development',
      description: 'Tailor-made software solutions designed to meet your specific business requirements and goals.',
      features: ['Custom Solutions', 'Agile Development', 'Expert Team', 'Quality Assurance']
    },
    {
      icon: <RocketLaunchIcon className="h-12 w-12 text-green-600" />,
      title: 'Client Collaboration',
      description: 'Seamless collaboration throughout the development process with regular updates and transparent communication.',
      features: ['Regular Updates', 'Transparent Process', 'Flexible Communication', 'Feedback Integration']
    }
  ];

  const stats = [
    { label: 'Projects Delivered', value: '50+' },
    { label: 'Happy Clients', value: '100+' },
    { label: 'Years Experience', value: '5+' },
    { label: 'Support Available', value: '24/7' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                  Blitzs<span className="text-yellow-400">.</span> 
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-400">
                    Expert Developers
                  </span>
                </h1>
                <p className="text-lg md:text-xl mb-8 text-blue-100 leading-relaxed">
                  We are a team of expert developers passionate about creating innovative software solutions. 
                  From ready-made projects to custom development, we deliver excellence in every line of code.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/projects"
                    className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    <SparklesIcon className="h-5 w-5 mr-2" />
                    Explore Projects
                  </Link>
                  <Link
                    to="/custom-project"
                    className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
                  >
                    <RocketLaunchIcon className="h-5 w-5 mr-2" />
                    Hire Us
                  </Link>
                </div>
              </motion.div>
            </div>
            
            <div className="hidden lg:block">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="relative"
              >
                <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                  <div className="grid gap-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/20 rounded-lg p-4">
                        <div className="text-2xl font-bold">React</div>
                        <div className="text-sm opacity-75">Frontend</div>
                      </div>
                      <div className="bg-white/20 rounded-lg p-4">
                        <div className="text-2xl font-bold">Node.js</div>
                        <div className="text-sm opacity-75">Backend</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/20 rounded-lg p-4">
                        <div className="text-2xl font-bold">Python</div>
                        <div className="text-sm opacity-75">AI/ML</div>
                      </div>
                      <div className="bg-white/20 rounded-lg p-4">
                        <div className="text-2xl font-bold">AWS</div>
                        <div className="text-sm opacity-75">Cloud</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full opacity-80 animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-pink-400 rounded-full opacity-60 animate-bounce"></div>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Animated background elements */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply dark:purple-400 opacity-20 animate-pulse"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply dark:yellow-400 opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply dark:pink-400 opacity-20 animate-pulse delay-2000"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What We Offer
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Our expertise spans across various technologies and domains, ensuring we can deliver 
              the perfect solution for your needs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl mb-6 mx-auto">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-center mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-700 dark:text-gray-300">
                      <ShieldCheckIcon className="h-5 w-5 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
              Discover our best projects that showcase our expertise and commitment to quality.
            </p>
            <Link
              to="/projects"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300"
            >
              View All Projects
              <svg className="ml-2 h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11 10.293 8.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </motion.div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="bg-white dark:bg-gray-700 rounded-xl p-6 shadow-sm animate-pulse">
                  <div className="bg-gray-300 dark:bg-gray-600 h-48 rounded-lg mb-4"></div>
                  <div className="bg-gray-300 dark:bg-gray-600 h-6 rounded mb-2"></div>
                  <div className="bg-gray-300 dark:bg-gray-600 h-4 rounded mb-4"></div>
                  <div className="bg-gray-300 dark:bg-gray-600 h-10 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                {featuredProjects.slice(0, 6).map((project, index) => (
                  <motion.div
                    key={project._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </div>
              
              {featuredProjects.length > 6 && (
                <div className="text-center">
                  <Link
                    to="/projects"
                    className="inline-flex items-center px-6 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300"
                  >
                    View All Projects
                    <svg className="ml-2 h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11 10.293 8.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 text-blue-100 leading-relaxed">
              Whether you need a ready-made solution or want to build something custom, 
              we're here to help you succeed. Let's create something amazing together.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/custom-project"
                className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
              >
                <CogIcon className="h-5 w-5 mr-2" />
                Get Custom Solution
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                <SparklesIcon className="h-5 w-5 mr-2" />
                Browse Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;