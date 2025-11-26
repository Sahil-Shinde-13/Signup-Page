
function Step1({ form, handleChange, errors }) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium text-gray-800">
        Personal Information
      </h2>

        {/* Full name */}
      <div>
        <label className="block text-sm mb-1">Full Name</label>
        <input type="text" name="fullName" value={form.fullName} onChange={handleChange} placeholder="Enter Your Name"
          className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        {errors.fullName && (
          <p className="text-sm text-red-600 mt-1">{errors.fullName}</p>
        )}
      </div>

        {/* Email */}
      <div>
        <label className="block text-sm mb-1">Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter Your Email"
          className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        {errors.email && (
          <p className="text-sm text-red-600 mt-1">{errors.email}</p>
        )}
      </div>
        
        {/* Phone */}
      <div>
        <label className="block text-sm mb-1">Phone</label>
        <input type="text" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 9876543210"
          className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        {errors.phone && (
          <p className="text-sm text-red-600 mt-1">{errors.phone}</p>
        )}
      </div>
    </div>
  )
}

export default Step1