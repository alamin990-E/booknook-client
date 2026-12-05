import LoadingSpinner from '@/components/Loading';
import React from 'react';

const loading = () => {
    return (
        <div>
        <LoadingSpinner text=" Loading..." ></LoadingSpinner>
    </div>
    );
};

export default loading;