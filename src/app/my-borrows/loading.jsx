import LoadingSpinner from '@/components/Loading';
import React from 'react';

const MyBorrowLoading = () => {
    return (
        <div>
            <LoadingSpinner text="Borrow Books Loading..."></LoadingSpinner>
        </div>
    );
};

export default MyBorrowLoading;