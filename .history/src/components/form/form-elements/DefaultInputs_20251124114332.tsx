"use client";
import React, { useState, useTransition } from 'react';
import ComponentCard from '../../common/ComponentCard';
import Label from '../Label';
import Input from '../input/InputField';
import Select from '../Select';
import { ChevronDownIcon, EyeCloseIcon, EyeIcon, TimeIcon } from '../../../icons';
import DatePicker from '@/components/form/date-picker';
import { useDropzone } from 'react-dropzone';
import Switch from '../switch/Switch';
import Button from '@/components/ui/button/Button';
import { useRouter } from "next/navigation";

export default function DefaultInputs() {

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
    const [email, setEmail] = useState('');
  const [project, setProject] = useState('');
  const [imageUrl, setImageUrl] = useState();
  const [salary, setSalary] = useState();
  const [image, setImage] = useState(null);
  const [employeeActive, setEmployeeActive] = useState(true);
  const router = useRouter();
const [isPending, startTransition] = useTransition();
  const handleSwitchChange = (checked) => {
    setEmployeeActive(checked);
  };

  const onDrop = (acceptedFiles) => {
    setImage(acceptedFiles[0]);
  };

  // ✅ Moved outside & fixed
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

const handleSubmit = (e) => {
  e.preventDefault();

  startTransition(async () => {
    if (!image) {
      alert("Please select an image");
      return;
    }

    // Upload Image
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
      project,
      salary,
      email,
      imageUrl: uploadedUrl,
      employeeActive,
    };

    const result = await fetch("/api/storeData", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(employeeData),
    });

    if (result.status === 200) {
      showToast.success("Employee Successfully Registered", {
        duration: 4000,
        progress: true,
        position: "top-right",
        transition: "bounceIn",
        icon: "",
        sound: true,
      });

      router.push("/benchEmployee");
    } else {
      alert("Something went wrong during Employee Registration. Try again!");
      router.push("/benchEmployee");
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
  const handleSelectChangeProject = (value) => {
    setProject(value);
  };

  return (
    <ComponentCard title="Employee Registration">
      <div className="space-y-6">

        <div>
          <Label>Employee Name</Label>
          <Input onChange={(event) => setName(event.target.value)} type="text" />
        </div>

        <div>
          <Label>Employee Email</Label>
          <Input onChange={(event) => setEmail(event.target.value)} type="text" />
        </div>

        <div>
          <Label>Select Role</Label>
          <div className="relative">
            <Select
              options={options}
              placeholder="Select an option"
              onChange={handleSelectChange}
              className="dark:bg-dark-900"
            />
            <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
              <ChevronDownIcon />
            </span>
          </div>
        </div>

        <div>
          <Label>Select Project</Label>
          <div className="relative">
            <Select
              options={options}
              placeholder="Select an option"
              onChange={handleSelectChangeProject}
              className="dark:bg-dark-900"
            />
            <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
              <ChevronDownIcon />
            </span>
          </div>
        </div>

        {/* ✅ Your Dropzone is same, only input onChange removed & fixed */}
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
                <div className="flex h-[68px] w-[68px]  items-center justify-center rounded-full bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-400">
                  <svg className="fill-current" width="29" height="28" viewBox="0 0 29 28">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M14.5019 3.91699C14.2852 3.91699 14.0899 4.00891 13.953 4.15589L8.57363 9.53186C8.28065 9.82466 8.2805 10.2995 8.5733 10.5925C8.8661 10.8855 9.34097 10.8857 9.63396 10.5929L13.7519 6.47752V18.667C13.7519 19.0812 14.0877 19.417 14.5019 19.417C14.9161 19.417 15.2519 19.0812 15.2519 18.667V6.48234L19.3653 10.5929C19.6583 10.8857 20.1332 10.8855 20.426 10.5925C20.7188 10.2995 20.7186 9.82463 20.4256 9.53184L15.0838 4.19378C14.9463 4.02488 14.7367 3.91699 14.5019 3.91699ZM5.91626 18.667C5.91626 18.2528 5.58047 17.917 5.16626 17.917C4.75205 17.917 4.41626 18.2528 4.41626 18.667V21.8337C4.41626 23.0763 5.42362 24.0837 6.66626 24.0837H22.3339C23.5766 24.0837 24.5839 23.0763 24.5839 21.8337V18.667C24.5839 18.2528 24.2482 17.917 23.8339 17.917C23.4197 17.917 23.0839 18.2528 23.0839 18.667V21.8337C23.0839 22.2479 22.7482 22.5837 22.3339 22.5837H6.66626C6.25205 22.5837 5.91626 22.2479 5.91626 21.8337V18.667Z"
                    />
                  </svg>
                </div>
              </div>

              <h4 className="mb-3 font-semibold text-gray-800 text-theme-xl dark:text-white/90">
                {isDragActive ? "Drop Files Here" : "Drag & Drop Files Here"}
              </h4>

              <span className="text-center mb-5 block w-full max-w-[290px] text-sm text-gray-700 dark:text-gray-400">
                Drag and drop your PNG, JPG, WebP, SVG images here or browse
              </span>

              <span className="font-medium underline text-theme-sm text-brand-500">
                Browse File
              </span>
            </div>
          </form>
        </div>

        {image && <p className="text-sm text-green-600">Selected: {image.name}</p>}

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <div>
              <Label>Employee salary</Label>
              <Input onChange={(e) => setSalary(e.target.value)} type="text" />
            </div>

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
