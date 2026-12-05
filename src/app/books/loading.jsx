import LoadingSpinner from "@/components/Loading";
import React from "react";

const bookLoadingPage = () => {
  return (
    <div>
        <LoadingSpinner text="Books Loading..." ></LoadingSpinner>
    </div>
  );
};

export default bookLoadingPage;