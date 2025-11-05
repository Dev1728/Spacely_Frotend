"use client";
import React from "react";
import ProfileLayer from "@/src/components/profilelayer";
import BookingHistory from "@/src/components/BookingHistory";

const ProfileScreen = () => {
  return (
    <ProfileLayer title="Booking History">
      <BookingHistory />
    </ProfileLayer>
  );
};

export default ProfileScreen;
