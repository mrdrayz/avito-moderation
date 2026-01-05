import React from 'react';
import {
  Paper,
  Typography,
  Box,
  Divider,
  Chip,
} from '@mui/material';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from '@mui/lab';
import {
  CheckCircle as ApprovedIcon,
  Cancel as RejectedIcon,
  Edit as ChangesIcon,
} from '@mui/icons-material';
import type { ModerationHistory } from '@/types';

interface ModerationHistoryListProps {
  history: ModerationHistory[];
}

const actionConfig = {
  approved: {
    label: 'Одобрено',
    color: 'success' as const,
    icon: <ApprovedIcon />,
  },
  rejected: {
    label: 'Отклонено',
    color: 'error' as const,
    icon: <RejectedIcon />,
  },
  requestChanges: {
    label: 'На доработку',
    color: 'warning' as const,
    icon: <ChangesIcon />,
  },
};

const formatDateTime = (dateString: string): { date: string; time: string } => {
  const date = new Date(dateString);
  return {
    date: date.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }),
    time: date.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
};

const ModerationHistoryList: React.FC<ModerationHistoryListProps> = ({ history }) => {
  if (history.length === 0) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          История модерации
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Typography variant="body2" color="text.secondary">
          Это объявление ещё не проверялось
        </Typography>
      </Paper>
    );
  }

  // Сортируем по дате (новые сверху)
  const sortedHistory = [...history].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        История модерации
      </Typography>
      <Divider sx={{ mb: 2 }} />

      <Timeline position="right" sx={{ p: 0, m: 0 }}>
        {sortedHistory.map((item, index) => {
          const config = actionConfig[item.action];
          const { date, time } = formatDateTime(item.timestamp);

          return (
            <TimelineItem key={item.id}>
              <TimelineOppositeContent
                sx={{ flex: 0.3, py: 1.5 }}
                color="text.secondary"
              >
                <Typography variant="body2">{date}</Typography>
                <Typography variant="caption">{time}</Typography>
              </TimelineOppositeContent>

              <TimelineSeparator>
                <TimelineDot color={config.color}>
                  {config.icon}
                </TimelineDot>
                {index < sortedHistory.length - 1 && <TimelineConnector />}
              </TimelineSeparator>

              <TimelineContent sx={{ py: 1.5 }}>
                <Box>
                  <Chip
                    label={config.label}
                    color={config.color}
                    size="small"
                    sx={{ mb: 0.5 }}
                  />
                  <Typography variant="body2">
                    Модератор: <strong>{item.moderatorName}</strong>
                  </Typography>
                  {item.reason && (
                    <Typography variant="body2" color="text.secondary">
                      Причина: {item.reason}
                    </Typography>
                  )}
                  {item.comment && (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ fontStyle: 'italic', mt: 0.5 }}
                    >
                      "{item.comment}"
                    </Typography>
                  )}
                </Box>
              </TimelineContent>
            </TimelineItem>
          );
        })}
      </Timeline>
    </Paper>
  );
};

export default ModerationHistoryList;