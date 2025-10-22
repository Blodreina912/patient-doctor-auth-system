import React, { useState } from 'react';
import { User, Lock, Mail, MapPin, Stethoscope, Heart } from 'lucide-react';

const App = () => {
  const [currentView, setCurrentView] = useState('login');
  const [userType, setUserType] = useState('patient');
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [users, setUsers] = useState([]);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    addressLine1: '',
    city: '',
    state: '',
    pincode: '',
    profilePicture: ''
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          profilePicture: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateSignup = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.addressLine1.trim()) newErrors.addressLine1 = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';

    if (users.some(user => user.username === formData.username)) {
      newErrors.username = 'Username already exists';
    }
    if (users.some(user => user.email === formData.email)) {
      newErrors.email = 'Email already registered';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = () => {
    if (validateSignup()) {
      const newUser = {
        ...formData,
        userType,
        id: Date.now()
      };
      setUsers(prev => [...prev, newUser]);
      
      alert('Signup successful! Please login.');
      resetForm();
      setCurrentView('login');
    }
  };

  const handleLogin = () => {
    const user = users.find(
      u => u.username === formData.username && 
           u.password === formData.password &&
           u.userType === userType
    );

    if (user) {
      setLoggedInUser(user);
      setCurrentView('dashboard');
      resetForm();
    } else {
      setErrors({ login: 'Invalid credentials or user type' });
    }
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setCurrentView('login');
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      addressLine1: '',
      city: '',
      state: '',
      pincode: '',
      profilePicture: ''
    });
    setErrors({});
  };

  const InputField = ({ label, name, type = "text", icon: Icon, error }) => (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Icon className="h-5 w-5 text-indigo-400" />
          </div>
        )}
        <input
          type={type}
          name={name}
          value={formData[name]}
          onChange={handleInputChange}
          className={`w-full ${Icon ? 'pl-12' : 'pl-4'} pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 ${
            error ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white hover:border-indigo-300'
          }`}
          placeholder={`Enter ${label.toLowerCase()}`}
        />
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1 flex items-center">
          <span className="mr-1">⚠</span> {error}
        </p>
      )}
    </div>
  );

  if (currentView === 'dashboard' && loggedInUser) {
    const isPatient = loggedInUser.userType === 'patient';
    return (
      <div className={`min-h-screen ${isPatient ? 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50' : 'bg-gradient-to-br from-teal-50 via-emerald-50 to-green-50'} p-4 md:p-8`}>
        <div className="max-w-6xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-10 border border-white">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
              <div className="flex items-center gap-3">
                {isPatient ? (
                  <Heart className={`w-10 h-10 text-indigo-600`} />
                ) : (
                  <Stethoscope className={`w-10 h-10 text-emerald-600`} />
                )}
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    {isPatient ? 'Patient' : 'Doctor'} Dashboard
                  </h1>
                  <p className="text-gray-500 text-sm mt-1">Welcome back!</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="px-8 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition duration-200"
              >
                Logout
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1 flex flex-col items-center bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 shadow-lg">
                {loggedInUser.profilePicture ? (
                  <img
                    src={loggedInUser.profilePicture}
                    alt="Profile"
                    className="w-48 h-48 rounded-full object-cover border-4 border-white shadow-xl mb-4"
                  />
                ) : (
                  <div className="w-48 h-48 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center mb-4 shadow-xl">
                    <User className="w-24 h-24 text-white" />
                  </div>
                )}
                <h2 className="text-2xl font-bold text-gray-800 text-center">
                  {loggedInUser.firstName} {loggedInUser.lastName}
                </h2>
                <span className={`mt-2 px-4 py-1 rounded-full text-sm font-semibold ${
                  isPatient 
                    ? 'bg-indigo-100 text-indigo-700' 
                    : 'bg-emerald-100 text-emerald-700'
                }`}>
                  {isPatient ? '👤 Patient' : '⚕️ Doctor'}
                </span>
              </div>

              <div className="md:col-span-2 space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <div className="w-1 h-8 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full mr-3"></div>
                  Profile Information
                </h3>
                
                <div className="grid gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-2xl border border-indigo-100 hover:shadow-md transition duration-200">
                    <div className="flex items-center mb-2">
                      <User className="w-5 h-5 text-indigo-600 mr-2" />
                      <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Username</p>
                    </div>
                    <p className="text-xl font-bold text-gray-800 ml-7">{loggedInUser.username}</p>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-2xl border border-purple-100 hover:shadow-md transition duration-200">
                    <div className="flex items-center mb-2">
                      <Mail className="w-5 h-5 text-purple-600 mr-2" />
                      <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Email</p>
                    </div>
                    <p className="text-xl font-bold text-gray-800 ml-7">{loggedInUser.email}</p>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-2xl border border-green-100 hover:shadow-md transition duration-200">
                    <div className="flex items-center mb-2">
                      <MapPin className="w-5 h-5 text-emerald-600 mr-2" />
                      <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Address</p>
                    </div>
                    <div className="ml-7">
                      <p className="text-lg font-bold text-gray-800">{loggedInUser.addressLine1}</p>
                      <p className="text-lg font-semibold text-gray-600">
                        {loggedInUser.city}, {loggedInUser.state} - {loggedInUser.pincode}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-white/10 rounded-full -top-48 -left-48 blur-3xl"></div>
        <div className="absolute w-96 h-96 bg-white/10 rounded-full -bottom-48 -right-48 blur-3xl"></div>
      </div>

      <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl w-full max-w-2xl p-8 md:p-12 relative z-10 border border-white/20">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            {userType === 'patient' ? (
              <Heart className="w-16 h-16 text-indigo-600" />
            ) : (
              <Stethoscope className="w-16 h-16 text-emerald-600" />
            )}
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            {currentView === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-gray-600 text-lg">
            {currentView === 'login' ? 'Login to access your dashboard' : 'Sign up to get started'}
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setUserType('patient')}
            className={`px-8 py-3 rounded-xl font-semibold transition duration-200 transform hover:scale-105 ${
              userType === 'patient'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Heart className="w-5 h-5 inline mr-2 mb-1" />
            Patient
          </button>
          <button
            onClick={() => setUserType('doctor')}
            className={`px-8 py-3 rounded-xl font-semibold transition duration-200 transform hover:scale-105 ${
              userType === 'doctor'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Stethoscope className="w-5 h-5 inline mr-2 mb-1" />
            Doctor
          </button>
        </div>

        {currentView === 'login' ? (
          <div>
            <InputField
              label="Username"
              name="username"
              icon={User}
              error={errors.username}
            />
            <InputField
              label="Password"
              name="password"
              type="password"
              icon={Lock}
              error={errors.password}
            />

            {errors.login && (
              <div className="mb-4 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
                <p className="text-red-700 font-semibold">{errors.login}</p>
              </div>
            )}

            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transform hover:scale-105 transition duration-200 mb-6"
            >
              Login
            </button>

            <p className="text-center text-gray-600">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setCurrentView('signup');
                  resetForm();
                }}
                className="text-indigo-600 font-bold hover:text-indigo-700 transition"
              >
                Sign Up
              </button>
            </p>
          </div>
        ) : (
          <div className="max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            <div className="grid md:grid-cols-2 gap-4">
              <InputField
                label="First Name"
                name="firstName"
                error={errors.firstName}
              />
              <InputField
                label="Last Name"
                name="lastName"
                error={errors.lastName}
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Profile Picture
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white hover:border-indigo-300 transition duration-200"
              />
              {formData.profilePicture && (
                <img src={formData.profilePicture} alt="Preview" className="mt-3 w-24 h-24 rounded-full object-cover border-4 border-indigo-200 shadow-lg" />
              )}
            </div>

            <InputField
              label="Username"
              name="username"
              icon={User}
              error={errors.username}
            />
            <InputField
              label="Email"
              name="email"
              type="email"
              icon={Mail}
              error={errors.email}
            />
            <InputField
              label="Password"
              name="password"
              type="password"
              icon={Lock}
              error={errors.password}
            />
            <InputField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              icon={Lock}
              error={errors.confirmPassword}
            />

            <div className="border-t-2 border-gray-200 pt-6 mt-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <MapPin className="w-6 h-6 mr-2 text-indigo-600" />
                Address Details
              </h3>
              <InputField
                label="Address Line 1"
                name="addressLine1"
                error={errors.addressLine1}
              />
              <div className="grid md:grid-cols-3 gap-4">
                <InputField
                  label="City"
                  name="city"
                  error={errors.city}
                />
                <InputField
                  label="State"
                  name="state"
                  error={errors.state}
                />
                <InputField
                  label="Pincode"
                  name="pincode"
                  error={errors.pincode}
                />
              </div>
            </div>

            <button
              onClick={handleSignup}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transform hover:scale-105 transition duration-200 mt-8 mb-6"
            >
              Create Account
            </button>

            <p className="text-center text-gray-600">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setCurrentView('login');
                  resetForm();
                }}
                className="text-indigo-600 font-bold hover:text-indigo-700 transition"
              >
                Login
              </button>
            </p>
          </div>
        )}
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #6366f1, #a855f7);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #4f46e5, #9333ea);
        }
      `}</style>
    </div>
  );
};

export default App;
