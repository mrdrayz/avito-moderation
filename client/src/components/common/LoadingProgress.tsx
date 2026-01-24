import React from 'react';
import { Box, LinearProgress, Typography } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingProgressProps {
  loading: boolean;
  message?: string;
}

const LoadingProgress: React.FC<LoadingProgressProps> = ({ 
  loading, 
  message = 'Загрузка...' 
}) => {
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <Box sx={{ width: '100%', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
              <LinearProgress sx={{ flexGrow: 1 }} />
              <Typography variant="body2" color="text.secondary">
                {message}
              </Typography>
            </Box>
          </Box>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingProgress;