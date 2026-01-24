import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Button,
  CircularProgress,
  Alert,
  Chip,
  Divider,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  ArrowBack as BackIcon,
  ChevronLeft as PrevIcon,
  ChevronRight as NextIcon,
  PriorityHigh as UrgentIcon,
} from '@mui/icons-material';
import {
  ImageGallery,
  SellerInfo,
  ModerationHistoryList,
  ModerationActions,
} from '@/components/ads';
import { AnimatedPage, FadeIn } from '@/components/common';
import { useAd, useHotkeys } from '@/hooks';
import { useCurrentAdStore } from '@/store';

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(price);
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const ItemPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { adsList } = useCurrentAdStore();
  const { ad, loading, error, updateAd } = useAd(Number(id));

  const { prevAd, nextAd } = useMemo(() => {
    if (!ad || adsList.length === 0) {
      return { prevAd: null, nextAd: null };
    }

    const currentIndex = adsList.findIndex((item) => item.id === ad.id);
    return {
      prevAd: currentIndex > 0 ? adsList[currentIndex - 1] : null,
      nextAd: currentIndex < adsList.length - 1 ? adsList[currentIndex + 1] : null,
    };
  }, [ad, adsList]);

  const goBack = () => navigate('/list');
  const goPrev = () => prevAd && navigate(`/item/${prevAd.id}`);
  const goNext = () => nextAd && navigate(`/item/${nextAd.id}`);

  const handleApprove = async () => {
    if (ad) {
      const { adsApi } = await import('@/api');
      try {
        const response = await adsApi.approveAd(ad.id);
        updateAd(response.ad);
      } catch (err) {
        console.error('Ошибка одобрения:', err);
      }
    }
  };

  useHotkeys([
    { key: 'a', callback: handleApprove, enabled: !!ad && ad.status !== 'approved' },
    { key: 'ArrowLeft', callback: goPrev, enabled: !!prevAd },
    { key: 'ArrowRight', callback: goNext, enabled: !!nextAd },
    { key: 'Escape', callback: goBack },
  ]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error || !ad) {
    return (
      <AnimatedPage>
        <Box>
          <Button startIcon={<BackIcon />} onClick={goBack} sx={{ mb: 2 }}>
            Назад к списку
          </Button>
          <Alert severity="error">{error || 'Объявление не найдено'}</Alert>
        </Box>
      </AnimatedPage>
    );
  }

  return (
    <AnimatedPage>
      <Box>
        <FadeIn>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Button startIcon={<BackIcon />} onClick={goBack}>
              Назад к списку
            </Button>

            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                startIcon={<PrevIcon />}
                onClick={goPrev}
                disabled={!prevAd}
              >
                Предыдущее
              </Button>
              <Button
                variant="outlined"
                endIcon={<NextIcon />}
                onClick={goNext}
                disabled={!nextAd}
              >
                Следующее
              </Button>
            </Box>
          </Box>
        </FadeIn>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' },
            gap: 3,
          }}
        >
          {/* Левая колонка */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Галерея */}
            <FadeIn delay={0.1}>
              <Paper sx={{ p: 3 }}>
                <ImageGallery images={ad.images} title={ad.title} />
              </Paper>
            </FadeIn>

            <FadeIn delay={0.2}>
              <Paper sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Typography variant="h4" component="h1">
                    {ad.title}
                  </Typography>
                  {ad.priority === 'urgent' && (
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <Chip
                        icon={<UrgentIcon />}
                        label="Срочное"
                        color="error"
                        size="small"
                      />
                    </motion.div>
                  )}
                </Box>

                <Typography variant="h3" color="primary" fontWeight="bold" sx={{ mb: 2 }}>
                  {formatPrice(ad.price)}
                </Typography>

                <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
                  <Chip label={ad.category} variant="outlined" />
                  <Typography variant="body2" color="text.secondary">
                    Создано: {formatDate(ad.createdAt)}
                  </Typography>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Typography variant="h6" gutterBottom>
                  Описание
                </Typography>
                <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
                  {ad.description}
                </Typography>
              </Paper>
            </FadeIn>

            {ad.characteristics && Object.keys(ad.characteristics).length > 0 && (
              <FadeIn delay={0.3}>
                <Paper sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Характеристики
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Table size="small">
                    <TableBody>
                      {Object.entries(ad.characteristics).map(([key, value]) => (
                        <TableRow key={key}>
                          <TableCell
                            component="th"
                            sx={{ fontWeight: 'bold', width: '40%', color: 'text.secondary' }}
                          >
                            {key}
                          </TableCell>
                          <TableCell>{value}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Paper>
              </FadeIn>
            )}

            <FadeIn delay={0.4}>
              <ModerationHistoryList history={ad.moderationHistory || []} />
            </FadeIn>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <FadeIn delay={0.2} direction="left">
              <ModerationActions ad={ad} onActionComplete={updateAd} />
            </FadeIn>

            <FadeIn delay={0.3} direction="left">
              <SellerInfo seller={ad.seller} />
            </FadeIn>
          </Box>
        </Box>
      </Box>
    </AnimatedPage>
  );
};

export default ItemPage;