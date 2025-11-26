import { useState } from "react"

function Step2({ form, errors, handleChange}) {

    const[show,setShow] = useState(false);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium text-gray-800">
        Account Details
      </h2>

        {/* User name */}
      <div>
        <label className="block text-sm mb-1">Username</label>
        <input type="text" name="username" value={form.username} onChange={handleChange} placeholder="your username"
          className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        {errors.username && (
          <p className="text-sm text-red-600 mt-1">{errors.username}</p>
        )}
      </div>

        {/* Password */}
      <div>
        <label className="block text-sm mb-1">Password</label>
        <div className="flex gap-2">
          <input type={show ? "text" : "password"} name="password" value={form.password} onChange={handleChange}placeholder="At least 6 characters"
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          <button
            type="button"
            className="px-3 py-2 border rounded-lg text-sm hover:bg-gray-100"
            onClick={() => setShow((prev) => !prev)}>
            {show ? "Hide" : "Show"}
          </button>
        </div>

        {errors.password && (
          <p className="text-sm text-red-600 mt-1">{errors.password}</p>
        )}
      </div>

        {/* Confirm Password */}
      <div>
        <label className="block text-sm mb-1">
          Confirm Password
        </label>
        <input type={show ? "text" : "password"} name="confirmPassword" value={form.confirmPassword} onChange={handleChange}
          placeholder="Repeat your Password"
          className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        {errors.confirmPassword && (
          <p className="text-sm text-red-600 mt-1">
            {errors.confirmPassword}
          </p>
        )}
      </div>
    </div>
  )
}

export default Step2