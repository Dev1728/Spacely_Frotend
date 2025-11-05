"use client";
import React from "react";
import EditProfileForm from "@/src/components/EditProfile";
import ProfileLayer from "@/src/components/profilelayer";

const ProfileScreen = () => {
  return (
    <ProfileLayer title="Profile">
      <EditProfileForm />
    </ProfileLayer>
  );
};

export default ProfileScreen;
