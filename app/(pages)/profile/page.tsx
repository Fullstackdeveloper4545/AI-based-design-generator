"use client";

import React, { useState } from "react";
import Sidebar from "../../components/profile/Sidebar";
import useLocalStorage from "@/app/hooks/useLocalStorage";
import type { User } from "../../store/userStore";
import { useRouter } from "next/navigation";

interface Profile {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  whatsApp: string;
  sms: string;
  role: string;
  companySize: string;
  deliveryTime: string;
  budget: string;
}

export default function Profile() {
  const [storedValue] = useLocalStorage<User>("user");

  const [profile, setProfile] = useState<Profile>({
    firstName: storedValue?.name ? storedValue.name : "user first name",
    lastName: "user last name",
    email: storedValue?.email ? storedValue.email : "user@example.com",
    password: "********",
    whatsApp: "+7(987)564-1231",
    sms: "+7(987)564-1231",
    role: storedValue?.clientRole
      ? storedValue.clientRole
      : "Chief (CEO, CFO, CTO...)",
    companySize: storedValue?.companySize
      ? storedValue.companySize
      : "1 to 10 people",
    deliveryTime: storedValue?.deadline
      ? storedValue.deadline
      : "2 to 6 months",
    budget: storedValue?.budget ? storedValue.budget : "$5,000 - $25,000",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState<Profile>({ ...profile });
  const [showPassword, setShowPassword] = useState(false); // State for showing/hiding password

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
  };

  const router = useRouter();
  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("user");

      window.location.href = "/workspace";
    }


  };

  const handleCancel = () => {
    setEditedProfile({ ...profile });
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setEditedProfile((prev) => ({ ...prev, [field]: value }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleDoubleClick = () => {
    console.log("Double-click detected!");
    setIsEditing(true);
  };

  return (
    <div className="bg-slate-50 flex">
      <Sidebar />
      <div className="h-screen w-full flex justify-center items-center">
        <div className="h-screen bg-white rounded-lg p-4 w-3/4 max-w-4xl flex flex-col gap-6 overflow-y-auto hide-scrollbar">
          <ProfileAvatar />
          {!isEditing && (
            <div className="flex justify-end mt-4">
              <button
                onClick={handleEdit}
                className="px-3 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
              >
                Edit
              </button>
            </div>
          )}

          {isEditing && (
            <div className="flex justify-between mt-4">
              <button
                onClick={handleCancel}
                className="px-3 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-3 py-2 bg-[#ADB1FF] text-white rounded-lg hover:bg-[#b9bcf4]"
              >
                Save
              </button>
            </div>
          )}

          <Section title="Profile">
            <ProfileInfo
              profile={editedProfile}
              onChange={handleInputChange}
              isEditing={isEditing}
              togglePasswordVisibility={togglePasswordVisibility} // Pass the toggle function
              showPassword={showPassword}
              handleDoubleClick={handleDoubleClick}
            />
          </Section>

          {/* <Section title="Notification Settings">
						<NotificationSettings
							profile={editedProfile}
							onChange={handleInputChange}
							isEditing={isEditing}
							handleDoubleClick={handleDoubleClick}
						/>
					</Section> */}

          <Section title="Project Settings">
            <Settings
              profile={editedProfile}
              onChange={handleInputChange}
              isEditing={isEditing}
              handleDoubleClick={handleDoubleClick}
            />
          </Section>
          <div className="flex justify-end mt-4">
            <button
              onClick={handleLogout}
              className="px-3 py-2 bg-[#9C4464] text-white rounded-lg hover:bg-gray-300"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileAvatar() {
  return (
    <div className="w-full flex justify-center items-center mt-4 mb-4">
      <div className="w-32 h-32 bg-[#9C4464] text-4xl text-white font-bold rounded-full flex justify-center items-center">
        SP
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-black font-medium text-xl">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function EditableField({
  label,
  value,
  onChange,
  isEditing,
  isPassword = false,
  togglePasswordVisibility,
  showPassword,
  handleDoubleClick,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  isEditing: boolean;
  isPassword?: boolean;
  togglePasswordVisibility?: () => void;
  showPassword?: boolean;
  handleDoubleClick: () => void;
}) {
  return (
    <div className="flex items-center border-b-2">
      <label className="text-gray-700 w-1/6 text-sm">{label}</label>
      <div className="flex items-center w-5/6">
        {isEditing ? (
          <input
            type={isPassword && !showPassword ? "password" : "text"}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={!isEditing}
            className="w-full text-black px-3 py-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:rounded-lg text-sm bg-white"
          />
        ) : (
          <span
            className="w-full text-gray-700 px-3 py-2 border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:rounded-lg text-sm bg-white"
            onDoubleClick={() => {
              console.log("Double-click detected!");
              handleDoubleClick();
            }}
          >
            {isPassword ? "***********" : value}
          </span>
        )}

        {isPassword && isEditing && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="ml-2 text-gray-500"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>
    </div>
  );
}

function ProfileInfo({
  profile,
  onChange,
  isEditing,
  togglePasswordVisibility,
  showPassword,
  handleDoubleClick,
}: {
  profile: Profile;
  onChange: (field: string, value: string) => void;
  isEditing: boolean;
  togglePasswordVisibility: () => void;
  showPassword: boolean;
  handleDoubleClick: () => void;
}) {
  return (
    <div className="flex flex-col">
      <EditableField
        label="Phone"
        value={profile.firstName}
        onChange={(value) => onChange("firstName", value)}
        isEditing={isEditing}
        handleDoubleClick={handleDoubleClick}
      />
      {/* <EditableField
        label="Last name"
        value={profile.lastName}
        onChange={(value) => onChange("lastName", value)}
        isEditing={isEditing}
        handleDoubleClick={handleDoubleClick}
      /> */}
      <EditableField
        label="Email"
        value={profile.email}
        onChange={(value) => onChange("email", value)}
        isEditing={isEditing}
        handleDoubleClick={handleDoubleClick}
      />
      {/* <EditableField
        label="Password"
        handleDoubleClick={handleDoubleClick}
        value={profile.password}
        onChange={(value) => onChange("password", value)}
        isEditing={isEditing}
        isPassword
        togglePasswordVisibility={togglePasswordVisibility}
        showPassword={showPassword}
      /> */}
    </div>
  );
}

function NotificationSettings({
  profile,
  onChange,
  isEditing,
  handleDoubleClick,
}: {
  profile: Profile;
  onChange: (field: string, value: string) => void;
  isEditing: boolean;
  handleDoubleClick: () => void;
}) {
  return (
    <div className="flex flex-col gap-2 ">
      <EditableField
        handleDoubleClick={handleDoubleClick}
        label="WhatsApp"
        value={profile.whatsApp}
        onChange={(value) => onChange("whatsApp", value)}
        isEditing={isEditing}
      />
      <EditableField
        handleDoubleClick={handleDoubleClick}
        label="SMS"
        value={profile.sms}
        onChange={(value) => onChange("sms", value)}
        isEditing={isEditing}
      />
    </div>
  );
}

function Settings({
  profile,
  onChange,
  isEditing,
  handleDoubleClick,
}: {
  profile: Profile;
  onChange: (field: string, value: string) => void;
  isEditing: boolean;
  handleDoubleClick: () => void;
}) {
  return (
    <div className="flex flex-col gap-2 ">
      <EditableField
        label="Role"
        value={profile.role}
        onChange={(value) => onChange("role", value)}
        isEditing={isEditing}
        handleDoubleClick={handleDoubleClick}
      />
      <EditableField
        label="Company Size"
        value={profile.companySize}
        onChange={(value) => onChange("companySize", value)}
        isEditing={isEditing}
        handleDoubleClick={handleDoubleClick}
      />
      <EditableField
        label="Delivery Time"
        value={profile.deliveryTime}
        onChange={(value) => onChange("deliveryTime", value)}
        isEditing={isEditing}
        handleDoubleClick={handleDoubleClick}
      />
      <EditableField
        label="Budget"
        value={profile.budget}
        onChange={(value) => onChange("budget", value)}
        isEditing={isEditing}
        handleDoubleClick={handleDoubleClick}
      />
    </div>
  );
}
