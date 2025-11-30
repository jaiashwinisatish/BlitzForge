import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  BriefcaseIcon,
  UserGroupIcon,
  ChatBubbleLeftIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  CalendarIcon,
  DocumentTextIcon,
  UsersIcon
} from "@heroicons/react/24/outline";


const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalUsers: 0,
    totalRequests: 0,
    totalRevenue: 0,
    monthlyGrowth: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Mock data for demonstration
      setStats({
        totalProjects: 50,
        totalUsers: 1200,
        totalRequests: 25,
        totalRevenue: 45000,
        monthlyGrowth: 15.5
      });

      setRecentActivity([
        {
          id: 1,
          type: 'purchase',
          title: 'New project purchase',
          description: 'React Dashboard Template purchased by john@example.com',
          time: '2 minutes ago',
          icon: CurrencyDollarIcon,
          color: 'text-green-600'
        },
        {
          id: 2,
          type: 'request',
          title: 'New custom request',
          description: 'Custom e-commerce platform requested by sarah@example.com',
          time: '15 minutes ago',
          icon: ChatBubbleLeftIcon,
          color: 'text-blue-600'
        },
        {
          id: 3,
          type: 'user',
          title: 'New user registered',
          description: 'mike@example.com joined Blitzs',
          time: '1 hour ago',
          icon: UsersIcon,
          color: 'text-purple-600'
        },
        {
          id: 4,
          type: 'project',
          title: 'Project updated',
          description: 'Vue.js Admin Panel updated to v2.1.0',
          time: '3 hours ago',
          icon: DocumentTextIcon,
          color: 'text-yellow-600'
        }
      ]);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const statsCards = [
    {
      title: 'Total Projects',
      value: stats.totalProjects,
      icon: BriefcaseIcon,
      color: 'from-blue-600 to-blue-700',
      bgColor: 'bg-blue-50 dark:bg-blue-900/30'
    },
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: UserGroupIcon,
      color: 'from-green-600 to-green-700',
      bgColor: 'bg-green-50 dark:bg-green-900/30'
    },
    {
      title: 'Total Requests',
      value: stats.totalRequests,
      icon: ChatBubbleLeftIcon,
      color: 'from-purple-600 to-purple-700',
      bgColor: 'bg-purple-50 dark:bg-purple-900/30'
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(stats.totalRevenue),
      icon: CurrencyDollarIcon,
      color: 'from-yellow-600 to-yellow-700',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/30'
    }
  ];

  const quickActions = [
    {
      title: 'Add New Project',
      description: 'Create and publish a new project',
      icon: BriefcaseIcon,
      color: 'blue',
      href: '/admin/projects/new'
    },
    {
      title: 'Manage Users',
      description: 'View and manage user accounts',
      icon: UserGroupIcon,
      color: 'green',
      href: '/admin/users'
    },
    {
      title: 'Review Requests',
      description: 'Check and respond to custom requests',
      icon: ChatBubbleLeftIcon,
      color: 'purple',
      href: '/admin/requests'
    },
    {
      title: 'View Reports',
      description: 'Generate and view analytics reports',
      icon: TrendingUpIcon,
      color: 'yellow',
      href: '/admin/reports'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Admin Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Welcome back! Here's an overview of your platform performance.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      >
        {statsCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 ${stat.bgColor}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                  {stat.value}
                </p>
              </div>
              <div className={`h-12 w-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center text-white`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Performance Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8"
      >
        {/* Monthly Growth */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Growth</h3>
            <div className="flex items-center space-x-3">
              <div className="h-16 w-16 bg-gradient-to-r from-green-600 to-green-700 rounded-full flex items-center justify-center">
                <ArrowTrendingUpIcon className="h-8 w-8 text-white" />
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">
                  +{stats.monthlyGrowth}%
                </div>
                <div className="text-sm text-green-600">from last month</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
              {quickActions.map((action) => {
                const Icon = action.icon;
                const colors = {
                  blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
                  green: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
                  purple: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
                  yellow: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                };
                
                return (
                  <a
                    key={action.title}
                    href={action.href}
                    className={`p-4 rounded-lg hover:shadow-md transition-all duration-300 cursor-pointer border ${colors[action.color]}`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`h-10 w-10 bg-gradient-to-r from-${action.color}-600 to-${action.color}-700 rounded-lg flex items-center justify-center`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {action.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                          {action.description}
                        </p>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Recent Activity</h3>
        
        {loading ? (
          <div className="animate-pulse">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="flex space-x-4 mb-6">
                <div className="h-12 w-12 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
                  <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {recentActivity.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex space-x-4">
                  <div className={`h-12 w-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center ${activity.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      {activity.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                      {activity.description}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center">
                      <CalendarIcon className="h-3 w-3 mr-1" />
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default AdminDashboard;