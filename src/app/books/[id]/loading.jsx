import LoadingSpinner from '@/components/Loading';
import React from 'react';

const loadingBookDetails = () => {
    return (
        <div>
            <LoadingSpinner text="Book details loading..."></LoadingSpinner>
        </div>
    );
};

export default loadingBookDetails;