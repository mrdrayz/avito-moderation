import React, { useState } from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  FormControlLabel,
  Switch,
} from '@mui/material';
import { AdCard, AdsFilters, AdsPagination, BulkActions } from '@/components/ads';
import { useAds } from '@/hooks';

const ListPage: React.FC = () => {
  const { ads, pagination, loading, error, refetch } = useAds();
  const [showCheckboxes, setShowCheckboxes] = useState(false);

  return (
    <Box>
      {/* Заголовок */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Объявления на модерации
        </Typography>

        <FormControlLabel
          control={
            <Switch
              checked={showCheckboxes}
              onChange={(e) => setShowCheckboxes(e.target.checked)}
            />
          }
          label="Массовые операции"
        />
      </Box>

      {/* Фильтры */}
      <AdsFilters />

      {/* Bulk Actions */}
      {showCheckboxes && <BulkActions ads={ads} onActionComplete={refetch} />}

      {/* Состояние загрузки */}
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress size={60} />
        </Box>
      )}

      {/* Ошибка */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Список объявлений */}
      {!loading && !error && (
        <>
          {ads.length === 0 ? (
            <Alert severity="info">
              Объявления не найдены. Попробуйте изменить параметры поиска.
            </Alert>
          ) : (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, 1fr)',
                  md: 'repeat(3, 1fr)',
                  lg: 'repeat(4, 1fr)',
                },
                gap: 3,
              }}
            >
              {ads.map((ad) => (
                <Box key={ad.id}>
                  <AdCard ad={ad} showCheckbox={showCheckboxes} />
                </Box>
              ))}
            </Box>
          )}

          {/* Пагинация */}
          {pagination && pagination.totalPages > 0 && (
            <AdsPagination pagination={pagination} />
          )}
        </>
      )}
    </Box>
  );
};

export default ListPage;