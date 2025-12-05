"use client";
import React, { useEffect, useState } from "react";
// Assuming these are correctly imported
import { useModal } from "../../hooks/useModal"; 
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Label from "../form/Label";
import Image from "next/image";

export default function UserMetaCardClientComponent({ data }) {
  const { isOpen, openModal, closeModal } = useModal();

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    country: "",
    city_state: "",
  });

  useEffect(() => {
    // Ensure data is available and is an array with at least one element
    if (data && data.length > 0) {
      setFormData({
        name: data[0].name || "",
        role: data[0].role || "",
        country: data[0].country || "",
        city_state: data[0].city_state || "",
      });
    }
  }, [data]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Corrected: Use a more general event type if the exact MouseEvent is causing issues
  const handleSave = (e: React.MouseEvent<HTMLButtonElement> | React.FormEvent) => { 
    // CRUCIAL FIX: Prevent the default form submission behavior
    e.preventDefault(); 
    
    // Simulate an API call to save the data
    setTimeout(() => {
      console.log("Saved data:", formData);
      alert("User data saved successfully!");
      closeModal();
    }, 1000); // Simulate a 1-second delay
  };

  return (
    <>
      <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col items-center w-full gap-6 xl:flex-row">
            <div className="w-20 h-20 overflow-hidden border border-gray-200 rounded-full dark:border-gray-800">
              <Image
                width={80}
                height={80}
                src={"/images/user/owner.jpg"}
                alt="user"
              />
            </div>
            <div className="order-3 xl:order-2">
              <h4 className="mb-2 text-lg font-semibold text-center text-gray-800 dark:text-white/90 xl:text-left">
                {formData.name}
              </h4>
              <div className="flex flex-col items-center gap-1 text-center xl:flex-row xl:gap-3 xl:text-left">
                <p className="text-sm text-gray-500 dark:text-gray-400">{formData.role}</p>
                <div className="hidden h-3.5 w-px bg-gray-300 dark:bg-gray-700 xl:block"></div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {formData.city_state}, {formData.country}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

     
    </>
  );
}