// client/src/pages/SeriesMoviesPage.jsx
import React from 'react';
import FilteredMoviesGrid from '../components/common/FilteredMoviesGrid';

const SeriesMoviesPage = () => {
    return <FilteredMoviesGrid movieType="series" pageTitle="Phim Bộ" />;
};

export default SeriesMoviesPage;
