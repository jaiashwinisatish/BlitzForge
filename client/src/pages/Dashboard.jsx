import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from "react-router-dom";

import { useAuth } from '../context/AuthContext';
import { purchasesAPI, clientRequestsAPI } from '../services/api';
import toast from 'react-hot-toast';

import {
  UserIcon,
  ArrowDownTrayIcon,
  BriefcaseIcon,
  ChatBubbleLeftIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  PlusIcon,
  EyeIcon,
  ArrowDownTrayIcon as DownloadIcon
} from '@heroicons/react/24/outline';


const Dashboard = () => {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [purchases, setPurchases] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || ''
  });

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      
      // Fetch purchases
      const purchasesResponse = await purchasesAPI.getUserPurchases();
      if (purchasesResponse.data.success) {
        setPurchases(purchasesResponse.data.data);
      }
      
      // Fetch requests
      const requestsResponse = await clientRequestsAPI.getUserRequests();
      if (requestsResponse.data.success) {
        setRequests(requestsResponse.data.data);
      }
    } catch (error) {
      toast.error('Failed to load dashboard data');
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    
    if (!profileForm.fullName || !profileForm.email) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      const result = await updateProfile(profileForm);
      if (result.success) {
        toast.success('Profile updated successfully');
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="h-4 w-4" />;
      case 'pending':
        return <ClockIcon className="h-4 w-4" />;
      case 'cancelled':
        return <XCircleIcon className="h-4 w-4" />;
      default:
        return <ExclamationTriangleIcon className="h-4 w-4" />;
    }
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: UserIcon },
    { id: 'purchases', name: 'My Purchases', icon: BriefcaseIcon },
    { id: 'requests', name: 'My Requests', icon: ChatBubbleLeftIcon }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded mb-8"></div>
            <div className="grid gap-8">
              {[...Array(4)].map((_, index) => (
                <div key={index} className="h-32 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Dashboard</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Welcome back, {user?.fullName}! Manage your projects, purchases, and requests from here.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              {/* User Info */}
              <div className="text-center mb-8">
                <div className="h-20 w-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <UserIcon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  {user?.fullName}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{user?.email}</p>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-2">
                  {user?.role?.toUpperCase()}
                </span>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors duration-200 ${
                        activeTab === tab.id
                          ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-medium'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <Icon className="h-5 w-5 mr-3 flex-shrink-0" />
                      {tab.name}
                    </button>
                  );
                })}
              </nav>

              {/* Quick Actions */}
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Quick Actions</h4>
                <div className="space-y-2">
                  <Link
                    to="/projects"
                    className="flex items-center px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                  >
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Browse Projects
                  </Link>
                  <Link
                    to="/custom-project"
                    className="flex items-center px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                  >
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Request Custom Project
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Account Overview</h2>
                  
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-blue-600 dark:text-blue-300">Total Purchases</p>
                          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                            {purchases.length}
                          </p>
                        </div>
                        <BriefcaseIcon className="h-8 w-8 text-blue-500" />
                      </div>
                    </div>
                    
                    <div className="bg-green-50 dark:bg-green-900/30 rounded-lg p-6 border border-green-200 dark:border-green-800">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-green-600 dark:text-green-300">Active Requests</p>
                          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                            {requests.filter(r => r.status === 'pending').length}
                          </p>
                        </div>
                        <ChatBubbleLeftIcon className="h-8 w-8 text-green-500" />
                      </div>
                    </div>
                    
                    <div className="bg-purple-50 dark:bg-purple-900/30 rounded-lg p-6 border border-purple-200 dark:border-purple-800">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-purple-600 dark:text-purple-300">Download Available</p>
                          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                            {purchases.filter(p => p.downloadCount < p.maxDownloads).length}
                          </p>
                        </div>
                        <DownloadIcon className="h-8 w-8 text-purple-500" />
                      </div>
                    </div>
                  </div>

                  {/* Profile Form */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Profile Information</h3>
                    <form onSubmit={handleProfileUpdate} className="space-y-4">
                      <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Full Name
                        </label>
                        <input
                          type="text"
                          id="fullName"
                          value={profileForm.fullName}
                          onChange={(e) => setProfileForm({...profileForm, fullName: e.target.value})}
                          className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          value={profileForm.email}
                          onChange={(e) => setProfileForm({...profileForm, email: e.target.value})}
                          className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <button
                          type="submit"
                          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
                        >
                          Update Profile
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Purchases Tab */}
              {activeTab === 'purchases' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">My Purchases</h2>
                  
                  {purchases.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="text-gray-400 mb-4">
                        <BriefcaseIcon className="mx-auto h-12 w-12" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No purchases yet</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-6">
                        You haven't purchased any projects yet. Browse our collection to get started.
                      </p>
                      <Link
                        to="/projects"
                        className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
                      >
                        <PlusIcon className="h-5 w-5 mr-2" />
                        Browse Projects
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {purchases.map((purchase, index) => (
                        <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                {purchase.projectId?.title || 'Unknown Project'}
                              </h3>
                              <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                                ${purchase.amount} • {new Date(purchase.purchasedAt).toLocaleDateString()}
                              </p>
                              <div className="flex items-center space-x-4 mt-2">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(purchase.paymentStatus)}`}>
                                  {getStatusIcon(purchase.paymentStatus)}
                                  <span className="ml-1">{purchase.paymentStatus}</span>
                                </span>
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                  License: {purchase.licenseKey}
                                </span>
                              </div>
                            </div>
                            <div className="flex space-x-2">
                              <button className="inline-flex items-center px-3 py-1.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                                <EyeIcon className="h-4 w-4 mr-1" />
                                View
                              </button>
                              {purchase.downloadCount < purchase.maxDownloads && (
                                <button className="inline-flex items-center px-3 py-1.5 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors duration-200">
                                  <DownloadIcon className="h-4 w-4 mr-1" />
                                  Download
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Requests Tab */}
              {activeTab === 'requests' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">My Requests</h2>
                  
                  {requests.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="text-gray-400 mb-4">
                        <ChatBubbleLeftIcon className="mx-auto h-12 w-12" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No requests yet</h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-6">
                        You haven't submitted any custom project requests yet. 
                        Let us know what you need!
                      </p>
                      <Link
                        to="/custom-project"
                        className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
                      >
                        <PlusIcon className="h-5 w-5 mr-2" />
                        Request Custom Project
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {requests.map((request, index) => (
                        <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                {request.projectRequirements.substring(0, 50)}...
                              </h3>
                              <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                                Budget: {request.budget} • {new Date(request.createdAt).toLocaleDateString()}
                              </p>
                              <div className="flex items-center space-x-4 mt-2">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                                  {getStatusIcon(request.status)}
                                  <span className="ml-1 capitalize">{request.status}</span>
                                </span>
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                  Priority: {request.priority}
                                </span>
                              </div>
                            </div>
                            <div className="flex space-x-2">
                              <button className="inline-flex items-center px-3 py-1.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                                <EyeIcon className="h-4 w-4 mr-1" />
                                View Details
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;