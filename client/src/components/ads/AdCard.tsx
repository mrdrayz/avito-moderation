import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Box,
  Checkbox,
  CardActionArea,
} from '@mui/material';
import {
  Schedule as ScheduleIcon,
  PriorityHigh as UrgentIcon,
} from '@mui/icons-material';
import type { Advertisement } from '@/types';
import { useSelectedAdsStore } from '@/store';

interface AdCardProps {
  ad: Advertisement;
  showCheckbox?: boolean;
}

// Цвета для статусов
const statusConfig = {
  pending: { label: 'На модерации', color: 'warning' as const },
  approved: { label: 'Одобрено', color: 'success' as const },
  rejected: { label: 'Отклонено', color: 'error' as const },
  draft: { label: 'Черновик', color: 'default' as const },
};

// Форматирование даты
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

// Форматирование цены
const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(price);
};

const AdCard: React.FC<AdCardProps> = ({ ad, showCheckbox = false }) => {
  const navigate = useNavigate();
  const { toggleSelection, isSelected } = useSelectedAdsStore();

  const status = statusConfig[ad.status];
  const isUrgent = ad.priority === 'urgent';
  const selected = isSelected(ad.id);

  const handleCardClick = () => {
    navigate(`/item/${ad.id}`);
  };

  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSelection(ad.id);
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        border: selected ? '2px solid' : '1px solid',
        borderColor: selected ? 'primary.main' : 'divider',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
      }}
    >
      {/* Чекбокс для bulk-операций */}
      {showCheckbox && (
        <Checkbox
          checked={selected}
          onClick={handleCheckboxClick}
          sx={{
            position: 'absolute',
            top: 8,
            left: 8,
            zIndex: 1,
            bgcolor: 'background.paper',
            borderRadius: 1,
            '&:hover': {
              bgcolor: 'background.paper',
            },
          }}
        />
      )}

      {/* Индикатор срочности */}
      {isUrgent && (
        <Chip
          icon={<UrgentIcon />}
          label="Срочное"
          color="error"
          size="small"
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            zIndex: 1,
          }}
        />
      )}

      <CardActionArea onClick={handleCardClick} sx={{ flexGrow: 1 }}>
        {/* Изображение */}
        <CardMedia
          component="img"
          height="180"
          image={ad.images[0] || 'https://via.placeholder.com/300x180?text=Нет+фото'}
          alt={ad.title}
          sx={{ objectFit: 'cover' }}
        />

        <CardContent sx={{ flexGrow: 1 }}>
          {/* Название */}
          <Typography
            variant="h6"
            component="h2"
            gutterBottom
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {ad.title}
          </Typography>

          {/* Цена */}
          <Typography
            variant="h5"
            color="primary"
            fontWeight="bold"
            gutterBottom
          >
            {formatPrice(ad.price)}
          </Typography>

          {/* Категория */}
          <Chip
            label={ad.category}
            size="small"
            variant="outlined"
            sx={{ mb: 1 }}
          />

          {/* Дата и статус */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mt: 2,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <ScheduleIcon fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {formatDate(ad.createdAt)}
              </Typography>
            </Box>

            <Chip
              label={status.label}
              color={status.color}
              size="small"
            />
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default AdCard;