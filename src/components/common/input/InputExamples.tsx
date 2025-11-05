import React, { useState } from "react";
import { Input } from "./Input";

const InputExamples = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const validateEmail = () => {
    if (email && !/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address");
    } else {
      setError("");
    }
  };

  return (
    <div className="space-y-6 p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-inter-bold">Input Component Examples</h2>

      <div className="space-y-1">
        <h3 className="text-lg font-inter-medium">With Label</h3>
        <Input
          variant="withLabel"
          label="Full Name"
          type="text"
          placeholder="John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="space-y-1">
        <h3 className="text-lg font-inter-medium">With Helper Text</h3>
        <Input
          variant="withLabel"
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={validateEmail}
          error={error}
          helperText="We'll never share your email."
        />
      </div>

      <div className="space-y-1">
        <h3 className="text-lg font-inter-medium">With Error</h3>
        <Input
          variant="withLabel"
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={
            password.length > 0 && password.length < 8
              ? "Password must be at least 8 characters"
              : ""
          }
        />
      </div>

      <div className="space-y-1">
        <h3 className="text-lg font-inter-medium">Without Label</h3>
        <Input
          variant="withoutLabel"
          type="search"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Custom styling */}
      <div className="space-y-1">
        <h3 className="text-lg font-inter-medium">Custom Styling</h3>
        <Input
          variant="withLabel"
          label="Phone Number"
          type="tel"
          placeholder="(123) 456-7890"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          wrapperClassName="bg-gray-50 p-4 rounded"
          inputClassName="bg-white border-2 border-orange-300 focus:ring-orange-500"
          labelClassName="text-orange-600"
        />
      </div>

      {/* Default (automatically handling label presence) */}
      <div className="space-y-1">
        <h3 className="text-lg font-inter-medium">Default Variant</h3>
        <Input
          label="With Label (using default variant)"
          placeholder="This shows a label"
        />
        <div className="h-4"></div>
        <Input placeholder="No label (using default variant)" />
      </div>
    </div>
  );
};

export default InputExamples;
