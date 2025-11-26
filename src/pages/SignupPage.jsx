import { useState } from "react"
import Step1 from "../components/Step1";
import Step2 from "../components/Step2";
import Step3 from "../components/Step3";


function SignupPage() {

    const[form,setForm] = useState({
        fullName: "",
        email: "",
        phone: "",
        username: "",
        password: "",
        confirmPassword: ""
    });
    const[loading,setLoading] = useState(false);
    const[errors,setErrors] = useState({});
    const[step,setStep] = useState(1);
    const[showWarning,setShowWarning] = useState(false);

    const handleChange = (e) =>{
        const {name, value} = e.target;
        setForm((prev) => ({...prev, [name]: value}));
    };

    // navigation handler
    const next = () => {
      let isValid = true
      
      if(step === 1) isValid = validateStep1();
      if(step === 2) isValid = validateStep2();

      if(!isValid){
        setShowWarning(true);
        return;
      }

      setShowWarning(false);
      setErrors({});
      setStep((s) => Math.min(3, s + 1));
    };

    const back = () => {
      setErrors({});
      setStep((s) => Math.max(1, s - 1));
    };

    const goTo = (stepNumber) => setStep(stepNumber);

    // submit
    const handleSubmit = async(e) => {
        e.preventDefault();

        if(!validateStep1() || !validateStep2()){
          setStep(1);
          return;
        }

        setLoading(true);
        await new Promise((r) => setTimeout(r, 700));
        setLoading(false);
        setStep(4);
    }

    // Validation for step 1
    const validateStep1 = () =>{
        const newErrors = {};

        if(!form.fullName.trim()) newErrors.fullName = "Full name is required";
        if(!form.email.trim()) newErrors.email = "Email is required";
        else if(!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Enter a valid email"
        if(!form.phone.trim()) newErrors.phone = "Phone number is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    // Validation for step 2
    const validateStep2 = () =>{
      const newErrors = {};
      if(!form.username.trim()) newErrors.username = "Username is required";
      if(!form.password.trim()) newErrors.password = "Password is required";
      else if(form.password.length < 6) newErrors.password = "Password must be at least 6 characters";
      if(!form.confirmPassword.trim()) newErrors.confirmPassword = "Please confirm your password";
      else if(form.confirmPassword !== form.password) newErrors.confirmPassword = "Passwords do not match";

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
    <div className="w-full max-w-md sm:max-w-lg bg-white shadow-lg rounded-xl p-6 sm:p-8">

      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-2">
        <h1 className="text-2xl font-semibold text-gray-800">Create Account</h1>
        <div className="text-sm text-gray-500">
          Step {Math.min(step, 3)} of 3
        </div>
      </header>

      {/* Progress Indicator */}
      <div className="bg-gray-200 h-2 rounded mb-6 overflow-hidden">
        <div className={
            "h-2 bg-blue-600 transition-all duration-300 " +
            (step === 1 ? "w-1/3" : step === 2 ? "w-2/3" : "w-full")}/>
      </div>

          {/* Form body */}
      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <Step1 form={form} handleChange={handleChange} errors={errors} />
        )}

        {step === 2 && (
          <Step2 form={form} handleChange={handleChange} errors={errors} />
        )}

        {step === 3 && <Step3 form={form} goTo={goTo} />}

        {step === 4 && (
          <div className="text-center p-6 bg-green-50 rounded-lg border border-green-200">
            <h2 className="font-semibold text-green-700 text-lg">
              Signup Successful 🎉
            </h2>
            <p className="text-sm text-green-600 mt-1">
              Your account is ready.
            </p>
          </div>
        )}
        
        {/* Warning message */}
        {showWarning && (
          <p className="text-red-600 text-sm mt-3 text-center">
            Please fill all required fields before continuing.
          </p>
        )}

        {/* Navigation Buttons */}
        {step < 4 && (
          <div className="mt-8 flex items-center justify-between">
            <div>
              {step > 1 && (
                <button type="button" onClick={back}
                  className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-100 cursor-pointer">
                  Back
                </button>
              )}
            </div>

            <div>
              {step < 3 && (
                <button type="button" onClick={next}
                  className="px-5 py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition cursor-pointer">
                    Next
                </button>
              )}

              {step === 3 && (
                <button type="submit" disabled={loading}
                  className="px-5 py-2 rounded-lg text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400 transition cursor-pointer">
                  {loading ? "Submitting..." : "Submit"}
                </button>
              )}
            </div>
          </div>
        )}
      </form>
    </div>
  </div>
  )
}

export default SignupPage