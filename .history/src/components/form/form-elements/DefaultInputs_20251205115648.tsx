"use client";
import React, { useState, useTransition } from 'react';
import ComponentCard from '../../common/ComponentCard';
import Label from '../Label';
import Input from '../input/InputField';
import Select from '../Select';
import { ChevronDownIcon } from '../../../icons';
import { useDropzone } from 'react-dropzone';
import Button from '@/components/ui/button/Button';
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
export default function DefaultInputs() {

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [salary, setSalary] = useState();
  const [imageUrl, setImageUrl] = useState();
  const [image, setImage] = useState(null);
  const [employeeActive, setEmployeeActive] = useState(true);

  const [errors, setErrors] = useState({});

  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const onDrop = (acceptedFiles) => {
    setImage(acceptedFiles[0]);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  //  Client Side Validation
  const validateForm = () => {
    let newErrors = {};

    if (!name.trim()) newErrors.name = "Employee name is required";

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!role) newErrors.role = "Please select a role";

    if (!salary || isNaN(salary)) {
      newErrors.salary = "Salary must be a valid number";
    }

    if (!image) newErrors.image = "Please upload an image";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    startTransition(async () => {
      const formData = new FormData();
      formData.append("file", image);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const uploadData = await uploadRes.json();

      if (!uploadRes.ok) {
        alert("Image upload failed");
        return;
      }

      const uploadedUrl = uploadData.url;

      const employeeData = {
        name,
        role,
        salary,
        email,
        imageUrl: uploadedUrl,
        employeeActive,
      };

      const result = await fetch("/api/storeData", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(employeeData),
      });

      if (result.status === 200) {

      showToast.success("Employee Registered", {
        duration: 4000,
        progress: true,
        position: "top-right",
        transition: "bounceIn",
        icon: "",
        sound: true,
      });
        router.push("/benchEmployee");
      } else {
        alert("Something went wrong during Employee Registration.");
        router.push("/benchEmployee");
        toast.error("Something went wrong during Employee Registration.");
        // You might want to reconsider redirecting on failure, but I'll leave it for now.
      }
    });
  };

  const options = [
    { value: "marketing", label: "Marketing" },
    { value: "template", label: "Template" },
    { value: "development", label: "Development" },
  ];

  const handleSelectChange = (value) => {
    setRole(value);
  };

  return (
    <ComponentCard title="Employee Registration">
      <div className="space-y-6">

        {/* NAME */}
        <div>
          <Label>Employee Name</Label>
          <Input onChange={(event) => setName(event.target.value)} type="text" />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </div>

        {/* EMAIL */}
        <div>
          <Label>Employee Email</Label>
          <Input onChange={(event) => setEmail(event.target.value)} type="text" />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>

        {/* ROLE */}
{/* ROLE */}
<div>
  <Label>Employee Role</Label>
  <Input
    type="text"
    placeholder="Enter employee role"
    onChange={(e) => setRole(e.target.value)}
  />
  {errors.role && <p className="text-red-500 text-sm">{errors.role}</p>}
</div>


        {/* 👇 ORIGINAL DROPZONE UI — NO CHANGES */}
        <div className="transition border border-gray-300 border-dashed cursor-pointer dark:hover:border-brand-500 dark:border-gray-700 rounded-xl hover:border-brand-500">
          <form
            {...getRootProps()}
            className={`dropzone rounded-xl border-dashed border-gray-300 p-7 lg:p-10
            ${isDragActive
                ? "border-brand-500 bg-gray-100 dark:bg-gray-800"
                : "border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-900"
              }`}
            id="demo-upload"
          >

            <input {...getInputProps()} />

            <div className="dz-message flex flex-col items-center m-0!">
              <div className="mb-[22px] flex justify-center">
                <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-400">
                  <svg className="fill-current" width="29" height="28" viewBox="0 0 29 28">
                    <path d="M14.5 3.9c-.2 0-.4.1-.5.2L8.6 9.5c-.3.3-.3.8 0 1.1s.8.3 1.1 0l4.1-4.1v12.2c0 .4.3.8.8.8s.8-.3.8-.8V6.5l4.1 4.1c.3.3.8.3 1.1 0s.3-.8 0-1.1l-5.4-5.4c-.1-.2-.3-.3-.7-.3z" />
                  </svg>
                </div>
              </div>

              <h4 className="mb-3 font-semibold text-gray-800 text-theme-xl dark:text-white/90">
                {isDragActive ? "Drop Files Here" : "Drag & Drop Files Here"}
              </h4>

              <span className="text-center mb-5 block text-sm text-gray-700 dark:text-gray-400">
                Drag and drop your PNG, JPG, WebP, SVG images here or browse
              </span>

              <span className="font-medium underline text-theme-sm text-brand-500">
                Browse File
              </span>
            </div>
          </form>
        </div>

        {image && <p className="text-sm text-green-600">Selected: {image.name}</p>}
        {errors.image && <p className="text-red-500 text-sm">{errors.image}</p>}

        {/* SALARY */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div>
            <Label>Employee salary</Label>
            <Input onChange={(e) => setSalary(e.target.value)} type="text" />
            {errors.salary && <p className="text-red-500 text-sm">{errors.salary}</p>}
          </div>

          <div className="space-y-6 flex justify-center">
            <button
              disabled={isPending}
              onClick={handleSubmit}
              className="flex items-center justify-center px-10 py-2 text-white rounded-lg"
              style={{ backgroundColor: isPending ? "gray" : "blue" }}
            >
              {isPending ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                "Register"
              )}
            </button>
          </div>
        </div>

      </div>
    </ComponentCard>
  );
}
