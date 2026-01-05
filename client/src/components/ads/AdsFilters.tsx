import React, { useState } from 'react';
import {
  Paper,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
  Button,
  Box,
  InputAdornment,
  Collapse,
  IconButton,
  Typography,
  Slider,
  OutlinedInput,
  Chip,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Clear as ClearIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
} from '@mui/icons-material';
import { useFiltersStore } from '@/store';
import type { AdStatus } from '@/types';

// Опции статусов
const statusOptions: { value: AdStatus; label: string }[] = [
  { value: 'pending', label: 'На модерации' },
  { value: 'approved', label: 'Одобрено' },
  { value: 'rejected', label: 'Отклонено' },
  { value: 'draft', label: 'Черновик' },
];

// Опции сортировки
const sortOptions = [
  { value: 'createdAt-desc', label: 'Сначала новые' },
  { value: 'createdAt-asc', label: 'Сначала старые' },
  { value: 'price-asc', label: 'Цена: по возрастанию' },
  { value: 'price-desc', label: 'Цена: по убыванию' },
  { value: 'priority-desc', label: 'Сначала срочные' },
];

// Категории (в реальном приложении получали бы с сервера)
const categoryOptions = [
  { value: 1, label: 'Электроника' },
  { value: 2, label: 'Одежда' },
  { value: 3, label: 'Дом и сад' },
  { value: 4, label: 'Авто' },
  { value: 5, label: 'Недвижимость' },
];

const AdsFilters: React.FC = () => {
  const { filters, setFilters, resetFilters } = useFiltersStore();
  const [expanded, setExpanded] = useState(false);
  const [searchValue, setSearchValue] = useState(filters.search || '');
  const [priceRange, setPriceRange] = useState<[number, number]>([
    filters.minPrice || 0,
    filters.maxPrice || 1000000,
  ]);

  // Обработчик поиска
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const handleSearchSubmit = () => {
    setFilters({ search: searchValue, page: 1 });
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearchSubmit();
    }
  };

  // Обработчик статусов
  const handleStatusChange = (event: any) => {
    const value = event.target.value as AdStatus[];
    setFilters({ status: value, page: 1 });
  };

  // Обработчик категории
  const handleCategoryChange = (event: any) => {
    const value = event.target.value;
    setFilters({ categoryId: value || undefined, page: 1 });
  };

  // Обработчик сортировки
  const handleSortChange = (event: any) => {
    const [sortBy, sortOrder] = event.target.value.split('-');
    setFilters({
      sortBy: sortBy as 'createdAt' | 'price' | 'priority',
      sortOrder: sortOrder as 'asc' | 'desc',
    });
  };

  // Обработчик цены
  const handlePriceChange = (_event: Event, newValue: number | number[]) => {
    setPriceRange(newValue as [number, number]);
  };

  const handlePriceCommit = () => {
    setFilters({
      minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
      maxPrice: priceRange[1] < 1000000 ? priceRange[1] : undefined,
      page: 1,
    });
  };

  // Сброс фильтров
  const handleReset = () => {
    resetFilters();
    setSearchValue('');
    setPriceRange([0, 1000000]);
  };

  // Текущее значение сортировки
  const currentSort = `${filters.sortBy || 'createdAt'}-${filters.sortOrder || 'desc'}`;

  // Проверяем, есть ли активные фильтры
  const hasActiveFilters =
    (filters.status && filters.status.length > 0) ||
    filters.categoryId ||
    filters.minPrice ||
    filters.maxPrice ||
    filters.search;

  return (
    <Paper sx={{ p: 2, mb: 3 }}>
      {/* Основная строка с поиском и сортировкой */}
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        {/* Поиск */}
        <TextField
          placeholder="Поиск по названию..."
          value={searchValue}
          onChange={handleSearchChange}
          onKeyPress={handleSearchKeyPress}
          size="small"
          sx={{ flexGrow: 1, minWidth: 200 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            endAdornment: searchValue && (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  onClick={() => {
                    setSearchValue('');
                    setFilters({ search: undefined, page: 1 });
                  }}
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* Кнопка поиска */}
        <Button
          variant="contained"
          onClick={handleSearchSubmit}
          startIcon={<SearchIcon />}
        >
          Найти
        </Button>

        {/* Сортировка */}
        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel>Сортировка</InputLabel>
          <Select
            value={currentSort}
            onChange={handleSortChange}
            label="Сортировка"
          >
            {sortOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Кнопка раскрытия фильтров */}
        <Button
          variant="outlined"
          onClick={() => setExpanded(!expanded)}
          startIcon={<FilterIcon />}
          endIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        >
          Фильтры
          {hasActiveFilters && (
            <Chip
              label="!"
              size="small"
              color="primary"
              sx={{ ml: 1, height: 20, width: 20 }}
            />
          )}
        </Button>
      </Box>

      {/* Расширенные фильтры */}
      <Collapse in={expanded}>
        <Box sx={{ mt: 3, display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          {/* Фильтр по статусу */}
          <FormControl size="small" sx={{ minWidth: 200 }}>
            <InputLabel>Статус</InputLabel>
            <Select
              multiple
              value={filters.status || []}
              onChange={handleStatusChange}
              input={<OutlinedInput label="Статус" />}
              renderValue={(selected) =>
                selected
                  .map((s) => statusOptions.find((o) => o.value === s)?.label)
                  .join(', ')
              }
            >
              {statusOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  <Checkbox checked={(filters.status || []).includes(option.value)} />
                  <ListItemText primary={option.label} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Фильтр по категории */}
          <FormControl size="small" sx={{ minWidth: 200 }}>
            <InputLabel>Категория</InputLabel>
            <Select
              value={filters.categoryId || ''}
              onChange={handleCategoryChange}
              label="Категория"
            >
              <MenuItem value="">Все категории</MenuItem>
              {categoryOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Фильтр по цене */}
          <Box sx={{ minWidth: 300 }}>
            <Typography variant="body2" gutterBottom>
              Цена: {priceRange[0].toLocaleString()} ₽ — {priceRange[1].toLocaleString()} ₽
            </Typography>
            <Slider
              value={priceRange}
              onChange={handlePriceChange}
              onChangeCommitted={handlePriceCommit}
              valueLabelDisplay="auto"
              min={0}
              max={1000000}
              step={1000}
              valueLabelFormat={(value) => `${value.toLocaleString()} ₽`}
            />
          </Box>

          {/* Кнопка сброса */}
          <Button
            variant="text"
            color="error"
            onClick={handleReset}
            startIcon={<ClearIcon />}
            disabled={!hasActiveFilters}
          >
            Сбросить фильтры
          </Button>
        </Box>
      </Collapse>
    </Paper>
  );
};

export default AdsFilters;