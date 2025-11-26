
function Step3({ form , goTo}) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium text-gray-800">
        Review Your Details
      </h2>

      <div className="p-4 border rounded-lg bg-gray-50">
        <div className="flex justify-between items-center mb-2">
          <strong>Personal Information</strong>
          <button type="button" onClick={() => goTo(1)} className="text-blue-600 text-sm hover:underline cursor-pointer">
            Edit
          </button>
        </div>

        <p><strong>Name:</strong> {form.fullName || "—"}</p>
        <p><strong>Email:</strong> {form.email || "—"}</p>
        <p><strong>Phone:</strong> {form.phone || "—"}</p>
      </div>

      <div className="p-4 border rounded-lg bg-gray-50">
        <div className="flex justify-between items-center mb-2">
          <strong>Account Details</strong>
          <button type="button" onClick={() => goTo(2)}
            className="text-blue-600 text-sm hover:underline cursor-pointer">
            Edit
          </button>
        </div>

        <p><strong>Username:</strong> {form.username || "—"}</p>
        <p><strong>Password:</strong> {form.password ? "********" : "—"}</p>
      </div>
    </div>
  )
}

export default Step3