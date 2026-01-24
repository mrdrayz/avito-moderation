import React from 'react';
import { Box, Typography, CircularProgress, Alert } from '@mui/material';
import { motion } from 'framer-motion';
import {
  Assessment as TotalIcon,
  CheckCircle as ApprovedIcon,
  Cancel as RejectedIcon,
  AccessTime as TimeIcon,
} from '@mui/icons-material';
import {
  StatCard,
  ActivityChart,
  DecisionsChart,
  CategoriesChart,
  PeriodFilter,
} from '@/components/stats';
import { AnimatedPage, FadeIn } from '@/components/common';
import { useStats } from '@/hooks';

const formatTime = (seconds: number): string => {
  if (seconds < 60) {
    return `${seconds} сек`;
  }
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  if (minutes < 60) {
    return remainingSeconds > 0 ? `${minutes} мин ${remainingSeconds} сек` : `${minutes} мин`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours} ч ${remainingMinutes} мин`;
};

const StatsPage: React.FC = () => {
  const {
    summary,
    activityData,
    decisionsData,
    categoriesData,
    loading,
    error,
    period,
    setPeriod,
  } = useStats();

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <AnimatedPage>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Статистика модератора
          </Typography>
          <Alert severity="error">{error}</Alert>
        </Box>
      </AnimatedPage>
    );
  }

  const getTotalReviewed = (): number => {
    if (!summary) return 0;
    switch (period) {
      case 'today':
        return summary.totalReviewedToday;
      case 'week':
        return summary.totalReviewedThisWeek;
      case 'month':
        return summary.totalReviewedThisMonth;
      default:
        return summary.totalReviewed;
    }
  };

  const periodLabels = {
    today: 'за сегодня',
    week: 'за неделю',
    month: 'за месяц',
    custom: 'за период',
  };

  const statCards = [
    {
      title: `Проверено ${periodLabels[period]}`,
      value: getTotalReviewed(),
      subtitle: `Всего: ${summary?.totalReviewed || 0}`,
      icon: <TotalIcon />,
      color: 'primary' as const,
    },
    {
      title: 'Одобрено',
      value: `${summary?.approvedPercentage?.toFixed(1) || 0}%`,
      subtitle: 'от общего числа',
      icon: <ApprovedIcon />,
      color: 'success' as const,
    },
    {
      title: 'Отклонено',
      value: `${summary?.rejectedPercentage?.toFixed(1) || 0}%`,
      subtitle: 'от общего числа',
      icon: <RejectedIcon />,
      color: 'error' as const,
    },
    {
      title: 'Среднее время проверки',
      value: formatTime(summary?.averageReviewTime || 0),
      subtitle: 'на одно объявление',
      icon: <TimeIcon />,
      color: 'info' as const,
    },
  ];

  return (
    <AnimatedPage>
      <Box>
        <FadeIn>
          <Typography variant="h4" component="h1" gutterBottom>
            Статистика модератора
          </Typography>
        </FadeIn>

        <FadeIn delay={0.1}>
          <PeriodFilter value={period} onChange={setPeriod} />
        </FadeIn>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
            gap: 3,
            mb: 3,
          }}
        >
          {statCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1, duration: 0.3 }}
            >
              <StatCard {...card} />
            </motion.div>
          ))}
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              lg: 'repeat(2, 1fr)',
            },
            gap: 3,
            mb: 3,
          }}
        >
          <FadeIn delay={0.4}>
            <ActivityChart data={activityData} />
          </FadeIn>

          <FadeIn delay={0.5}>
            <DecisionsChart data={decisionsData} />
          </FadeIn>
        </Box>

        <FadeIn delay={0.6}>
          <CategoriesChart data={categoriesData} />
        </FadeIn>
      </Box>
    </AnimatedPage>
  );
};

export default StatsPage;