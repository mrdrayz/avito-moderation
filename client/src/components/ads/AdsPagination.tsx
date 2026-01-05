import React from 'react';
import { Box, Pagination, Typography, FormControl, Select, MenuItem } from '@mui/material';
import { useFiltersStore } from '@/store';
import type { Pagination as PaginationType } from '@/types';

interface AdsPaginationProps {
  pagination: PaginationType;
}

const AdsPagination: React.FC<AdsPaginationProps> = ({ pagination }) => {
  const { filters, setFilters } = useFiltersStore();

  const handlePageChange = (_event: React.ChangeEvent<unknown>, page: number) => {
    setFilters({ page });
    // Прокручиваем страницу вверх
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLimitChange = (event: any) => {
    setFilters({ limit: event.target.value, page: 1 });
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mt: 3,
        flexWrap: 'wrap',
        gap: 2,
      }}
    >
      {/* Информация о количестве */}
      <Typography variant="body2" color="text.secondary">
        Показано {(pagination.currentPage - 1) * pagination.itemsPerPage + 1} —{' '}
        {Math.min(pagination.currentPage * pagination.itemsPerPage, pagination.totalItems)} из{' '}
        {pagination.totalItems} объявлений
      </Typography>

      {/* Пагинация */}
      <Pagination
        count={pagination.totalPages}
        page={pagination.currentPage}
        onChange={handlePageChange}
        color="primary"
        showFirstButton
        showLastButton
      />

      {/* Количество на странице */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant="body2" color="text.secondary">
          На странице:
        </Typography>
        <FormControl size="small">
          <Select
            value={filters.limit || 10}
            onChange={handleLimitChange}
          >
            <MenuItem value={5}>5</MenuItem>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={20}>20</MenuItem>
            <MenuItem value={50}>50</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
  );
};

export default AdsPagination;