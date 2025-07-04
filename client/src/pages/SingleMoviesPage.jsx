// client/src/pages/SingleMoviesPage.jsx
import React from 'react';
import FilteredMoviesGrid from '../components/common/FilteredMoviesGrid';

const SingleMoviesPage = () => {
    return <FilteredMoviesGrid movieType="single" pageTitle="Phim Lẻ" />;
};

export default SingleMoviesPage;
