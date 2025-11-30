// client/src/components/Projects/ProjectCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  StarIcon, 
  ArrowDownTrayIcon,
  EyeIcon,
  CurrencyDollarIcon,
  CpuChipIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const ProjectCard = ({ project, viewMode = 'grid' }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const getDiscountedPrice = (price, discount) => {
    if (!discount) return price;
    return price - (price * discount / 100);
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300"
      >
        <div className="flex">
          {/* Image Section */}
          <div className="w-48 flex-shrink-0">
            <img
              src={project.images?.[0]?.url || '/default-project.jpg'}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
          
          {/* Content Section */}
          <div className="flex-1 p-6">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
                  {project.description}
                </p>
              </div>
              {project.isFeatured && (
                <span className="ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  Featured
                </span>
              )}
            </div>
            
            <div className="flex items-center mb-4">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mr-2">
                {project.category}
              </span>
              {project.tags?.slice(0, 2).map((tag, index) => (
                <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 mr-1">
                  {tag}
                </span>
              ))}
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <CurrencyDollarIcon className="h-4 w-4 mr-1" />
                  {project.discount ? (
                    <span>
                      <span className="line-through text-gray-400">${formatPrice(project.price)}</span>
                      <span className="ml-1 font-semibold text-green-600">
                        ${formatPrice(getDiscountedPrice(project.price, project.discount))}
                      </span>
                    </span>
                  ) : (
                    <span className="font-semibold">${formatPrice(project.price)}</span>
                  )}
                </div>
                
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <ClockIcon className="h-4 w-4 mr-1" />
                  {project.salesCount} sales
                </div>
                
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <StarIcon className="h-4 w-4 mr-1" />
                  {project.rating.toFixed(1)} ({project.reviewsCount})
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  <EyeIcon className="h-4 w-4 mr-1" />
                  View Details
                </Link>
                <button className="inline-flex items-center p-2 text-gray-400 hover:text-blue-600 transition-colors duration-200">
                  <ArrowDownTrayIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // Grid view
  return (
    <motion.div
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:shadow-xl"
    >
      <div className="relative">
        <img
          src={project.images?.[0]?.url || '/default-project.jpg'}
          alt={project.title}
          className="w-full h-48 object-cover"
        />
        
        {(project.discount || project.isFeatured) && (
          <div className="absolute top-4 left-4 flex space-y-2 flex-col">
            {project.discount && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                -{project.discount}%
              </span>
            )}
            {project.isFeatured && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 mt-1">
                Featured
              </span>
            )}
          </div>
        )}
        
        <div className="absolute top-4 right-4 flex space-y-2 flex-col">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            {project.category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
            {project.title}
          </h3>
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
          {project.description}
        </p>
        
        <div className="flex items-center mb-4 space-x-2">
          {project.tags?.slice(0, 3).map((tag, index) => (
            <span key={index} className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
              {tag}
            </span>
          ))}
          {project.tags && project.tags.length > 3 && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              +{project.tags.length - 3} more
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-sm font-semibold text-gray-900 dark:text-white">
            {project.discount ? (
              <span>
                <span className="line-through text-gray-400">${formatPrice(project.price)}</span>
                <span className="ml-1 font-semibold text-green-600">
                  ${formatPrice(getDiscountedPrice(project.price, project.discount))}
                </span>
              </span>
            ) : (
              <span>${formatPrice(project.price)}</span>
            )}
          </div>
          
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <StarIcon className="h-4 w-4 mr-1" />
            {project.rating.toFixed(1)} ({project.reviewsCount})
          </div>
        </div>
        
        <div className="flex space-x-3">
          <Link
            to={`/projects/${project.slug}`}
            className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <EyeIcon className="h-4 w-4 mr-2" />
            View Details
          </Link>
          <button className="inline-flex items-center p-2 text-gray-400 hover:text-blue-600 transition-colors duration-200 border border-gray-200 dark:border-gray-600 rounded-lg">
            <ArrowDownTrayIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;