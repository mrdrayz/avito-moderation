import React, { useState } from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  FormControlLabel,
  Switch,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { AdCard, AdsFilters, AdsPagination, BulkActions } from '@/components/ads';
import { AnimatedPage, LoadingProgress } from '@/components/common';
import { useAds } from '@/hooks';

const ListPage: React.FC = () => {
  const { ads, pagination, loading, error, refetch } = useAds();
  const [showCheckboxes, setShowCheckboxes] = useState(false);

  return (
    <AnimatedPage>
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" component="h1">
            Объявления на модерации
          </Typography>

          <FormControlLabel
            control={
              <Switch
                checked={showCheckboxes}
                onChange={(e) => setShowCheckboxes(e.target.checked)}
                size="small"
              />
            }
            label={<Typography variant="body2">Массовые операции</Typography>}
          />
        </Box>

        <AdsFilters />

        <AnimatePresence>
          {showCheckboxes && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <BulkActions ads={ads} onActionComplete={refetch} />
            </motion.div>
          )}
        </AnimatePresence>

        <LoadingProgress loading={loading} message="Загрузка объявлений..." />

        {loading && !ads.length && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress size={60} />
          </Box>
        )}

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            </motion.div>
          )}
        </AnimatePresence>

        {!loading && !error && (
          <>
            {ads.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Alert severity="info">
                  Объявления не найдены. Попробуйте изменить параметры поиска.
                </Alert>
              </motion.div>
            ) : (
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: 'repeat(2, 1fr)',
                    sm: 'repeat(3, 1fr)',
                    md: 'repeat(4, 1fr)',
                    lg: 'repeat(5, 1fr)',
                  },
                  gap: 1.5,
                  width: '100%',
                }}
              >
                <AnimatePresence mode="popLayout">
                  {ads.map((ad, index) => (
                    <motion.div
                      key={ad.id}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{
                        duration: 0.25,
                        delay: index * 0.03,
                        ease: [0.25, 0.1, 0.25, 1],
                      }}
                      layout
                      style={{ minWidth: 0 }}
                    >
                      <AdCard ad={ad} showCheckbox={showCheckboxes} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </Box>
            )}

            {pagination && pagination.totalPages > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <AdsPagination pagination={pagination} />
              </motion.div>
            )}
          </>
        )}
      </Box>
    </AnimatedPage>
  );
};

export default ListPage;