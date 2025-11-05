"use client";
import React from "react";
import ProfileLayer from "@/src/components/profilelayer";
import WishlistComponent from "@/src/components/wishlistComponent";

const ProfileScreen = () => {
  return (
    <ProfileLayer title="Wishlist">
      <WishlistComponent />
    </ProfileLayer>
  );
};

export default ProfileScreen;
