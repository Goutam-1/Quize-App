import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import axios from "axios";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

const signupSchema = z
  .object({
    firstName: z.string().min(2, "First name must be 2+ characters"),
    lastName: z.string().min(2, "Last name must be 2+ characters"),
    class: z.enum(["A", "B", "C"], { message: "Select your class" }),
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Min 6 chars"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Min 6 chars"),
});

const AuthForm = () => {
  const [isSignup, setIsSignup] = useState(true);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(isSignup ? signupSchema : loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      const res = await axios.post(
        `http://localhost:3000/api/student/${isSignup ? "signup" : "login"}`,
        data
      );

      // Server successful reply
      if (res.status === 201 || res.status === 200) {
        alert(res.data.message);

        if (!isSignup) {
          navigate("/dashboard"); // direct navigation after login
        } else {
          setIsSignup(false); // After signup → show login form
        }

        reset();
      }

    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-100 to-purple-100 p-4 transition-all">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6 sm:p-8 transition-all">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          {isSignup ? "Create Account" : "Login"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Signup Inputs */}
          {isSignup && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1">First Name</label>
                <input {...register("firstName")} className="w-full input-field" />
                {errors.firstName && (
                  <p className="error-text">{errors.firstName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Last Name</label>
                <input {...register("lastName")} className="w-full input-field" />
                {errors.lastName && (
                  <p className="error-text">{errors.lastName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Class</label>
                <select {...register("class")} className="w-full input-field">
                  <option value="">Select...</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                </select>
                {errors.class && <p className="error-text">{errors.class.message}</p>}
              </div>
            </>
          )}

          {/* Common Inputs */}
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input {...register("email")} className="w-full input-field" />
            {errors.email && <p className="error-text">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input type="password" {...register("password")} className="w-full input-field" />
            {errors.password && <p className="error-text">{errors.password.message}</p>}
          </div>

          {isSignup && (
            <div>
              <label className="block text-sm font-medium mb-1">Confirm Password</label>
              <input type="password" {...register("confirmPassword")} className="w-full input-field" />
              {errors.confirmPassword && (
                <p className="error-text">{errors.confirmPassword.message}</p>
              )}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition-all"
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="text-center mt-4 text-sm text-gray-600">
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            className="text-blue-600 font-semibold hover:underline"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>
      </div>

      <style>{`
        .input-field {
          padding: 10px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          outline: none;
          transition: 0.2s;
        }
        .input-field:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2);
        }
        .error-text {
          color: #ef4444;
          font-size: 13px;
        }
      `}</style>
    </div>
  );
};

export default AuthForm;
