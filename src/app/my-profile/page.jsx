import MyProfile from '@/components/MyProfile';
import React from 'react';

export const metadata = {
  title: "BookNook | My Profile",
};

const MyProfilePage = () => {
  return (
    <div>
        <MyProfile></MyProfile>
    </div>
  );
};

export default MyProfilePage;