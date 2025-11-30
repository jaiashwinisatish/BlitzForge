// client/src/components/Layout/Layout.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Menu, Transition, Dialog } from '@headlessui/react';
import {
  SunIcon,
  MoonIcon,
  UserIcon,
  Cog6ToothIcon,
  ShoppingBagIcon,
  ArrowRightOnRectangleIcon,
  ArrowLeftOnRectangleIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const Layout = ({ children }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navigation = [
    { name: 'Home', href: '/', current: location.pathname === '/' },
    { name: 'Projects', href: '/projects', current: location.pathname === '/projects' },
    { name: 'Custom Project', href: '/custom-project', current: location.pathname === '/custom-project' },
    { name: 'How to Use', href: '/how-to-use', current: location.pathname === '/how-to-use' },
  ];

  const handleLogout = async () => {
    await logout();
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">

      {/* NAVBAR */}
      <nav className="bg-white dark:bg-gray-800 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">

            {/* LOGO */}
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center">
                <div className="h-10 w-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-lg">B</span>
                </div>
                <span className="text-xl font-bold text-gray-800 dark:text-white">Blitzs</span>
              </Link>

              {/* Desktop Links */}
              <div className="hidden md:ml-8 md:flex md:space-x-8">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`inline-flex items-center px-1 pt-1 text-sm font-medium transition-colors duration-200 ${
                      item.current
                        ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600'
                        : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                {darkMode ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
              </button>

              {/* Auth */}
              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                  >
                    <UserIcon className="h-4 w-4 mr-2" />
                    Dashboard
                  </Link>

                  {/* User Menu */}
                  <Menu as="div" className="relative">
                    <Menu.Button className="flex items-center p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200">
                      <img
                        className="h-8 w-8 rounded-full object-cover"
                        src={user?.avatar || '/default-avatar.png'}
                        alt={user?.fullName}
                      />
                    </Menu.Button>

                    <Transition
                      as={React.Fragment}
                      enter="transition ease-out duration-200"
                      enterFrom="transform opacity-0 scale-95"
                      enterTo="transform opacity-100 scale-100"
                      leave="transition ease-in duration-75"
                      leaveFrom="transform opacity-100 scale-100"
                      leaveTo="transform opacity-0 scale-95"
                    >
                      <Menu.Items className="absolute right-0 w-48 mt-2 origin-top-right bg-white dark:bg-gray-800 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 py-1">
                        <Menu.Item>
                          {({ active }) => (
                            <Link
                              to="/dashboard"
                              className={`flex items-center px-4 py-2 text-sm ${
                                active ? 'bg-gray-100 dark:bg-gray-700' : 'text-gray-700 dark:text-gray-200'
                              }`}
                            >
                              <UserIcon className="h-4 w-4 mr-2" />
                              My Profile
                            </Link>
                          )}
                        </Menu.Item>

                        <Menu.Item>
                          {({ active }) => (
                            <Link
                              to="/dashboard"
                              className={`flex items-center px-4 py-2 text-sm ${
                                active ? 'bg-gray-100 dark:bg-gray-700' : 'text-gray-700 dark:text-gray-200'
                              }`}
                            >
                              <ShoppingBagIcon className="h-4 w-4 mr-2" />
                              My Projects
                            </Link>
                          )}
                        </Menu.Item>

                        <Menu.Item>
                          {({ active }) => (
                            <Link
                              to="/dashboard"
                              className={`flex items-center px-4 py-2 text-sm ${
                                active ? 'bg-gray-100 dark:bg-gray-700' : 'text-gray-700 dark:text-gray-200'
                              }`}
                            >
                              <Cog6ToothIcon className="h-4 w-4 mr-2" />
                              Settings
                            </Link>
                          )}
                        </Menu.Item>

                        <Menu.Item>
                          {({ active }) => (
                            <button
                              onClick={handleLogout}
                              className={`w-full text-left flex items-center px-4 py-2 text-sm ${
                                active ? 'bg-gray-100 dark:bg-gray-700' : 'text-gray-700 dark:text-gray-200'
                              }`}
                            >
                              <ArrowLeftOnRectangleIcon className="h-4 w-4 mr-2" />
                              Sign Out
                            </button>
                          )}
                        </Menu.Item>
                      </Menu.Items>
                    </Transition>
                  </Menu>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="flex items-center px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
                  >
                    <ArrowRightOnRectangleIcon className="h-4 w-4 mr-2" />
                    Sign In
                  </Link>

                  <Link
                    to="/register"
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                {isMenuOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* MOBILE MENU */}
        <Transition
          show={isMenuOpen}
          enter="transition ease-out duration-200"
          enterFrom="opacity-0 scale-95"
          enterTo="opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="opacity-100 scale-100"
          leaveTo="opacity-0 scale-95"
        >
          <Dialog as="div" className="md:hidden" onClose={() => setIsMenuOpen(false)}>
            <div className="fixed inset-0 bg-gray-600 bg-opacity-75" />

            <div className="fixed inset-0 flex z-40">
              <Dialog.Panel className="relative transform transition-all h-full max-w-xs w-full bg-white dark:bg-gray-800 shadow-xl">
                <div className="pt-5 pb-6 px-4">

                  {/* Mobile Logo */}
                  <div className="flex items-center justify-between">
                    <Link to="/" className="flex-shrink-0 flex items-center" onClick={() => setIsMenuOpen(false)}>
                      <div className="h-10 w-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-white font-bold text-lg">B</span>
                      </div>
                      <span className="text-xl font-bold text-gray-800 dark:text-white">Blitzs</span>
                    </Link>

                    <button
                      onClick={() => setIsMenuOpen(false)}
                      className="bg-white dark:bg-gray-800 rounded-md p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <XMarkIcon className="h-6 w-6" />
                    </button>
                  </div>

                  {/* Mobile Nav */}
                  <div className="mt-6">
                    <nav className="grid gap-2">
                      {navigation.map((item) => (
                        <Link
                          key={item.name}
                          to={item.href}
                          onClick={() => setIsMenuOpen(false)}
                          className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                            item.current
                              ? 'bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-300'
                              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                          }`}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </nav>

                    {/* Mobile Footer Items */}
                    <div className="mt-8 pt-4 border-t border-gray-200 dark:border-gray-700">

                      {/* Theme Toggle */}
                      <button
                        onClick={() => {
                          toggleTheme();
                          setIsMenuOpen(false);
                        }}
                        className="w-full flex items-center px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md"
                      >
                        {darkMode ? (
                          <>
                            <SunIcon className="h-5 w-5 mr-3" /> Light Mode
                          </>
                        ) : (
                          <>
                            <MoonIcon className="h-5 w-5 mr-3" /> Dark Mode
                          </>
                        )}
                      </button>

                      {isAuthenticated ? (
                        <>
                          <Link
                            to="/dashboard"
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md mt-2"
                          >
                            <UserIcon className="h-5 w-5 mr-3" />
                            Dashboard
                          </Link>

                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md mt-2"
                          >
                            <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-3" />
                            Sign Out
                          </button>
                        </>
                      ) : (
                        <>
                          <Link
                            to="/login"
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center px-3 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md mt-2"
                          >
                            <ArrowRightOnRectangleIcon className="h-5 w-5 mr-3" />
                            Sign In
                          </Link>

                          <Link
                            to="/register"
                            onClick={() => setIsMenuOpen(false)}
                            className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 mt-2"
                          >
                            Get Started
                          </Link>
                        </>
                      )}
                    </div>
                  </div>

                </div>
              </Dialog.Panel>
            </div>
          </Dialog>
        </Transition>
      </nav>

      {/* MAIN CONTENT */}
      <main>{children}</main>

      {/* FOOTER */}
      <footer className="bg-white dark:bg-gray-800 shadow-inner mt-16">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 md:flex md:items-center md:justify-between lg:px-8">

          {/* Social Links */}
          <div className="flex justify-center space-x-6 md:order-2">

            {/* GitHub */}
            <a href="#" className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
              <span className="sr-only">GitHub</span>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.33 6.84 9.67.5.1.68-.22.68-.48v-1.7c-2.78.62-3.36-1.37-3.36-1.37-.45-1.17-1.11-1.5-1.11-1.5-.99-.7.08-.69.08-.69 1.1.08 1.64 1.27 1.64 1.27 1 1.75 2.66 1.27 3.32.97.1-.77.4-1.27.72-1.54-2.46-1.86-3.99-1.07-1.58-.2-1.3-.75-2.18-1.37-.38-.66-.02-.22.02-.48 0-.23-.15-.46-.35-.6C3.23 14.87 4 14.06 4 14.06c0-.55.39-1.03.77-1.36-.08-.3-.02-.63-.02-1.21 0 0-.48-.02-.83-.03.02-.07.02-.14.02-.21.42-.61 1.24-.36 2.06-.02.82-.32 1.64-.32 2.46 0 .82-.34 1.64-.59 2.06.02.02.07.02.14.02.21-.35.03-.83.03-.83.03v1.21c.38.33.77.81.77 1.36 0 .7-.2 1.2-.52 1.53-.32.33-.76.51-1.2.51-1.66 0-3.32-.23-4.6-.58v1.7c0 .28.18.59.7.48A10.26 10.26 0 0022 12.26C22 6.58 17.52 2 12 2z"
                />
              </svg>
            </a>

            {/* Twitter */}
            <a href="#" className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
              <span className="sr-only">Twitter</span>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-6 w-6"
              >
                <path d="M8.29 20.25c7.55 0 11.68-6.26 11.68-11.68 0-.18 0-.36-.01-.53A8.36 8.36 0 0022 5.92a8.19 8.19 0 01-2.36.65 4.11 4.11 0 001.8-2.27 8.23 8.23 0 01-2.6.99A4.11 4.11 0 0016.52 4c-2.27 0-4.11 1.84-4.11 4.11 0 .32.03.64.1.94A11.65 11.65 0 013 5.15a4.11 4.11 0 001.27 5.49 4.07 4.07 0 01-1.86-.52v.05c0 1.97 1.4 3.62 3.27 4a4.1 4.1 0 01-1.85.07 4.12 4.12 0 003.84 2.85A8.26 8.26 0 012 18.58a11.62 11.62 0 006.29 1.84" />
              </svg>
            </a>

          </div>

          {/* Footer Text */}
          <div className="mt-8 md:mt-0 md:order-1">
            <p className="text-center text-base text-gray-400 dark:text-gray-500">
              &copy; 2023 Blitzs. All rights reserved.
            </p>
          </div>

        </div>
      </footer>
    </div>
  );
};

export default Layout;
