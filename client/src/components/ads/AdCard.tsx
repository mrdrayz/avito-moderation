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

const statusConfig = {
  pending: { label: 'На модерации', color: 'warning' as const },
  approved: { label: 'Одобрено', color: 'success' as const },
  rejected: { label: 'Отклонено', color: 'error' as const },
  draft: { label: 'Черновик', color: 'default' as const },
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
  });
};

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
        minWidth: 0, 
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        border: selected ? '2px solid' : '1px solid',
        borderColor: selected ? 'primary.main' : 'divider',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 3,
        },
      }}
    >
      {showCheckbox && (
        <Checkbox
          checked={selected}
          onClick={handleCheckboxClick}
          size="small"
          sx={{
            position: 'absolute',
            top: 2,
            left: 2,
            zIndex: 1,
            bgcolor: 'background.paper',
            borderRadius: 0.5,
            p: 0,
          }}
        />
      )}

      {isUrgent && (
        <Chip
          icon={<UrgentIcon sx={{ fontSize: 12 }} />}
          label="Срочно"
          color="error"
          size="small"
          sx={{
            position: 'absolute',
            top: 4,
            right: 4,
            zIndex: 1,
            height: 18,
            fontSize: '0.65rem',
            '& .MuiChip-label': { px: 0.5 },
            '& .MuiChip-icon': { ml: 0.5, mr: -0.5 },
          }}
        />
      )}

      <CardActionArea onClick={handleCardClick} sx={{ flexGrow: 1 }}>
        <CardMedia
          component="img"
          height="100"
          image={ad.images[0] || 'https://via.placeholder.com/200x100?text=Нет+фото'}
          alt={ad.title}
          sx={{ objectFit: 'cover' }}
        />

        <CardContent sx={{ p: 1, '&:last-child': { pb: 1 } }}>
          <Typography
            variant="body2"
            component="h2"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              fontWeight: 600,
              fontSize: '0.8rem',
              mb: 0.25,
            }}
          >
            {ad.title}
          </Typography>

          <Typography
            color="primary"
            fontWeight="bold"
            sx={{ fontSize: '0.9rem', mb: 0.5 }}
          >
            {formatPrice(ad.price)}
          </Typography>

          <Chip
            label={ad.category}
            size="small"
            variant="outlined"
            sx={{
              height: 18,
              fontSize: '0.6rem',
              mb: 0.5,
              '& .MuiChip-label': { px: 0.5 },
            }}
          />

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 0.25,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
              <ScheduleIcon sx={{ fontSize: 10 }} color="action" />
              <Typography sx={{ fontSize: '0.55rem', color: 'text.secondary' }}>
                {formatDate(ad.createdAt)}
              </Typography>
            </Box>

            <Chip
              label={status.label}
              color={status.color}
              size="small"
              sx={{
                height: 16,
                fontSize: '0.55rem',
                '& .MuiChip-label': { px: 0.5 },
              }}
            />
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default AdCard;