import React from 'react';
import {
  Paper,
  Typography,
  Box,
  Avatar,
  Rating,
  Divider,
} from '@mui/material';
import {
  Person as PersonIcon,
  Star as StarIcon,
  Inventory as AdsIcon,
  CalendarMonth as CalendarIcon,
} from '@mui/icons-material';
import type { Seller } from '@/types';

interface SellerInfoProps {
  seller: Seller;
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

const SellerInfo: React.FC<SellerInfoProps> = ({ seller }) => {
  // Преобразуем рейтинг из строки в число
  const ratingValue = parseFloat(seller.rating) || 0;

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Информация о продавце
      </Typography>
      <Divider sx={{ mb: 2 }} />

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
        <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main' }}>
          <PersonIcon />
        </Avatar>
        <Box>
          <Typography variant="subtitle1" fontWeight="bold">
            {seller.name}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Rating value={ratingValue} precision={0.1} size="small" readOnly />
            <Typography variant="body2" color="text.secondary">
              {seller.rating}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <AdsIcon color="action" fontSize="small" />
          <Typography variant="body2">
            Объявлений: <strong>{seller.totalAds}</strong>
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <CalendarIcon color="action" fontSize="small" />
          <Typography variant="body2">
            На Авито с <strong>{formatDate(seller.registeredAt)}</strong>
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
};

export default SellerInfo;