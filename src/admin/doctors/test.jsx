import { useState } from "react";
import {
  Phone,
  Mail,
  Lock,
  User,
  MapPin,
  Briefcase,
  Award,
  Calendar,
  Upload,
  FileText,
  Save,
  AlertCircle,
} from "lucide-react";

export default function EnhancedDoctorForm() {
  // State would be managed through props in a real component
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    phoneNumber: "",
    address: "",
    specialty_id: "",
    licenseNumber: "",
    yearsExperience: "",
    bio: "",
    profilePicture: null,
  });

  const [addingErrors, setAddingErrors] = useState({});
  const [isAdding, setIsAdding] = useState(false);

  // Mock specialties for the demo
  const specialties = [
    { id: 1, name: "Cardiology" },
    { id: 2, name: "Neurology" },
    { id: 3, name: "Pediatrics" },
    { id: 4, name: "Dermatology" },
    { id: 5, name: "Orthopedics" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClick = () => {
    setIsAdding(true);
    // Simulating form submission
    setTimeout(() => {
      setIsAdding(false);
    }, 2000);
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-200 dark:from-slate-800 dark:to-slate-950 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-700">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-700 dark:to-indigo-800 px-8 py-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-blue-500 opacity-20 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-indigo-500 opacity-20 blur-3xl"></div>

            <h1 className="text-3xl font-bold text-white flex items-center relative z-10">
              <User
                className="mr-4 p-1 bg-white bg-opacity-20 rounded-lg"
                size={32}
              />
              Add New Doctor
            </h1>
            <p className="text-blue-100 mt-2 max-w-2xl opacity-90">
              Create a new doctor profile by filling out the information below.
              All fields marked with an asterisk (*) are required.
            </p>
          </div>

          {/* Form */}
          <div className="p-8">
            <div className="space-y-12">
              {/* Account Information */}
              <div className="pb-6 border-b border-slate-200 dark:border-slate-700">
                <h2 className="text-xl font-semibold text-slate-800 dark:text-white mb-8 flex items-center">
                  <span className="p-2 mr-4 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-lg">
                    <User size={20} />
                  </span>
                  Account Information
                </h2>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                  <div className="group">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200"
                    >
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                        <Mail size={18} />
                      </div>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={credentials.email}
                        onChange={handleChange}
                        placeholder="doctor@example.com"
                        className="pl-12 pr-4 py-3.5 w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-500 focus:border-blue-500 text-base transition duration-200 shadow-sm"
                      />
                    </div>
                    {addingErrors.email && (
                      <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                        <AlertCircle size={16} className="mr-1" />
                        {addingErrors.email}
                      </p>
                    )}
                  </div>
                  <div className="group">
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200"
                    >
                      Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                        <Lock size={18} />
                      </div>
                      <input
                        type="password"
                        id="password"
                        name="password"
                        value={credentials.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        className="pl-12 pr-4 py-3.5 w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-500 focus:border-blue-500 text-base transition duration-200 shadow-sm"
                      />
                    </div>
                    {addingErrors.password && (
                      <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                        <AlertCircle size={16} className="mr-1" />
                        {addingErrors.password}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Personal Information */}
              <div className="pb-6 border-b border-slate-200 dark:border-slate-700">
                <h2 className="text-xl font-semibold text-slate-800 dark:text-white mb-8 flex items-center">
                  <span className="p-2 mr-4 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-lg">
                    <User size={20} />
                  </span>
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                  <div className="group">
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200"
                    >
                      First Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={credentials.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      className="px-4 py-3.5 w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-500 focus:border-purple-500 text-base transition duration-200 shadow-sm"
                    />
                    {addingErrors.firstName && (
                      <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                        <AlertCircle size={16} className="mr-1" />
                        {addingErrors.firstName}
                      </p>
                    )}
                  </div>
                  <div className="group">
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200"
                    >
                      Last Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={credentials.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      className="px-4 py-3.5 w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-500 focus:border-purple-500 text-base transition duration-200 shadow-sm"
                    />
                    {addingErrors.lastName && (
                      <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                        <AlertCircle size={16} className="mr-1" />
                        {addingErrors.lastName}
                      </p>
                    )}
                  </div>
                  <div className="group">
                    <label
                      htmlFor="phoneNumber"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200"
                    >
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                        <Phone size={18} />
                      </div>
                      <input
                        type="tel"
                        id="phoneNumber"
                        name="phoneNumber"
                        value={credentials.phoneNumber}
                        onChange={handleChange}
                        placeholder="+1 (555) 123-4567"
                        className="pl-12 pr-4 py-3.5 w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-500 focus:border-purple-500 text-base transition duration-200 shadow-sm"
                      />
                    </div>
                    {addingErrors.phoneNumber && (
                      <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                        <AlertCircle size={16} className="mr-1" />
                        {addingErrors.phoneNumber}
                      </p>
                    )}
                  </div>
                  <div className="group">
                    <label
                      htmlFor="address"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200"
                    >
                      Address <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                        <MapPin size={18} />
                      </div>
                      <input
                        type="text"
                        id="address"
                        name="address"
                        value={credentials.address}
                        onChange={handleChange}
                        placeholder="123 Medical Center Dr, City"
                        className="pl-12 pr-4 py-3.5 w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-500 focus:border-purple-500 text-base transition duration-200 shadow-sm"
                      />
                    </div>
                    {addingErrors.address && (
                      <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                        <AlertCircle size={16} className="mr-1" />
                        {addingErrors.address}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Professional Information */}
              <div className="pb-6 border-b border-slate-200 dark:border-slate-700">
                <h2 className="text-xl font-semibold text-slate-800 dark:text-white mb-8 flex items-center">
                  <span className="p-2 mr-4 bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300 rounded-lg">
                    <Briefcase size={20} />
                  </span>
                  Professional Information
                </h2>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                  <div className="group">
                    <label
                      htmlFor="specialty_id"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200"
                    >
                      Specialty <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200">
                        <Briefcase size={18} />
                      </div>
                      <select
                        id="specialty_id"
                        name="specialty_id"
                        value={credentials.specialty_id}
                        onChange={handleChange}
                        className="pl-12 pr-12 py-3.5 w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 dark:focus:ring-emerald-500 focus:border-emerald-500 text-base transition duration-200 shadow-sm appearance-none"
                      >
                        <option value="">Select Specialty</option>
                        {specialties.map((specialty) => (
                          <option key={specialty.id} value={specialty.id}>
                            {specialty.name}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                        <svg
                          className="fill-current h-4 w-4"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 20 20"
                        >
                          <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                        </svg>
                      </div>
                    </div>
                    {addingErrors.specialty_id && (
                      <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                        <AlertCircle size={16} className="mr-1" />
                        {addingErrors.specialty_id}
                      </p>
                    )}
                  </div>
                  <div className="group">
                    <label
                      htmlFor="licenseNumber"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200"
                    >
                      License Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200">
                        <Award size={18} />
                      </div>
                      <input
                        type="text"
                        id="licenseNumber"
                        name="licenseNumber"
                        value={credentials.licenseNumber}
                        onChange={handleChange}
                        placeholder="MD12345678"
                        className="pl-12 pr-4 py-3.5 w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 dark:focus:ring-emerald-500 focus:border-emerald-500 text-base transition duration-200 shadow-sm"
                      />
                    </div>
                    {addingErrors.licenseNumber && (
                      <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                        <AlertCircle size={16} className="mr-1" />
                        {addingErrors.licenseNumber}
                      </p>
                    )}
                  </div>
                  <div className="group">
                    <label
                      htmlFor="yearsExperience"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200"
                    >
                      Years of Experience{" "}
                      <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200">
                        <Calendar size={18} />
                      </div>
                      <input
                        type="number"
                        id="yearsExperience"
                        name="yearsExperience"
                        min="0"
                        max="70"
                        value={credentials.yearsExperience}
                        onChange={handleChange}
                        placeholder="10"
                        className="pl-12 pr-4 py-3.5 w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-emerald-500 dark:focus:ring-emerald-500 focus:border-emerald-500 text-base transition duration-200 shadow-sm"
                      />
                    </div>
                    {addingErrors.yearsExperience && (
                      <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                        <AlertCircle size={16} className="mr-1" />
                        {addingErrors.yearsExperience}
                      </p>
                    )}
                  </div>
                  <div className="group">
                    <label
                      htmlFor="profilePicture"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200"
                    >
                      Profile Picture
                    </label>
                    <div className="flex items-center">
                      <label className="cursor-pointer flex items-center justify-center w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition duration-200 group-hover:border-emerald-500 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 shadow-sm">
                        <Upload
                          size={18}
                          className="mr-3 text-slate-500 dark:text-slate-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
                        />
                        <span className="font-medium">Upload Image</span>
                        <input
                          type="file"
                          id="profilePicture"
                          name="profilePicture"
                          accept="image/*"
                          onChange={() => {}}
                          className="hidden"
                        />
                      </label>
                    </div>
                    {addingErrors.profilePicture && (
                      <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                        <AlertCircle size={16} className="mr-1" />
                        {addingErrors.profilePicture}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Biography */}
              <div>
                <div className="group">
                  <label
                    htmlFor="bio"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-200 flex items-center"
                  >
                    <FileText
                      size={18}
                      className="mr-2 text-amber-600 dark:text-amber-400"
                    />
                    Biography
                  </label>
                  <textarea
                    id="bio"
                    name="bio"
                    rows="6"
                    value={credentials.bio}
                    onChange={handleChange}
                    className="px-4 py-3.5 w-full rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-amber-500 dark:focus:ring-amber-500 focus:border-amber-500 text-base transition duration-200 shadow-sm"
                    placeholder="Add a brief professional biography highlighting your experience, education, research, and special interests in medicine..."
                  ></textarea>
                  {addingErrors.bio && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-400 flex items-center">
                      <AlertCircle size={16} className="mr-1" />
                      {addingErrors.bio}
                    </p>
                  )}
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    A comprehensive biography helps patients learn more about
                    your professional background and expertise.
                  </p>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-10">
              <button
                onClick={handleClick}
                disabled={isAdding}
                className={`w-full flex justify-center items-center py-4 px-6 rounded-xl shadow-lg text-base font-medium text-white ${
                  isAdding
                    ? "bg-slate-500 dark:bg-slate-600 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-700 dark:to-indigo-800 hover:from-blue-700 hover:to-indigo-800 dark:hover:from-blue-800 dark:hover:to-indigo-900"
                } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition duration-200 transform hover:translate-y-px active:translate-y-0.5`}
              >
                {isAdding ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    <Save className="mr-3" size={20} />
                    Create Doctor Profile
                  </>
                )}
              </button>
              <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
                By creating a profile, you agree to our
                <a
                  href="#"
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mx-1"
                >
                  Terms of Service
                </a>
                and
                <a
                  href="#"
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 ml-1"
                >
                  Privacy Policy
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
