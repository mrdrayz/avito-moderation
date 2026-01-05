import React, { useState } from 'react';
import { Box, IconButton, Modal, Fade } from '@mui/material';
import {
  ChevronLeft as PrevIcon,
  ChevronRight as NextIcon,
  Close as CloseIcon,
  ZoomIn as ZoomIcon,
} from '@mui/icons-material';

interface ImageGalleryProps {
  images: string[];
  title: string;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, title }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  // Если нет изображений, показываем placeholder
  const displayImages = images.length > 0 
    ? images 
    : ['https://via.placeholder.com/600x400?text=Нет+фото'];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? displayImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === displayImages.length - 1 ? 0 : prev + 1));
  };

  const handleThumbnailClick = (index: number) => {
    setSelectedIndex(index);
  };

  return (
    <Box>
      {/* Основное изображение */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: 400,
          borderRadius: 2,
          overflow: 'hidden',
          bgcolor: 'grey.100',
          mb: 2,
        }}
      >
        <Box
          component="img"
          src={displayImages[selectedIndex]}
          alt={`${title} - фото ${selectedIndex + 1}`}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            cursor: 'pointer',
          }}
          onClick={() => setModalOpen(true)}
        />

        {/* Кнопка увеличения */}
        <IconButton
          onClick={() => setModalOpen(true)}
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            bgcolor: 'rgba(0,0,0,0.5)',
            color: 'white',
            '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' },
          }}
        >
          <ZoomIcon />
        </IconButton>

        {/* Стрелки навигации */}
        {displayImages.length > 1 && (
          <>
            <IconButton
              onClick={handlePrev}
              sx={{
                position: 'absolute',
                left: 8,
                top: '50%',
                transform: 'translateY(-50%)',
                bgcolor: 'rgba(0,0,0,0.5)',
                color: 'white',
                '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' },
              }}
            >
              <PrevIcon />
            </IconButton>
            <IconButton
              onClick={handleNext}
              sx={{
                position: 'absolute',
                right: 8,
                top: '50%',
                transform: 'translateY(-50%)',
                bgcolor: 'rgba(0,0,0,0.5)',
                color: 'white',
                '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' },
              }}
            >
              <NextIcon />
            </IconButton>
          </>
        )}

        {/* Счётчик изображений */}
        {displayImages.length > 1 && (
          <Box
            sx={{
              position: 'absolute',
              bottom: 8,
              left: '50%',
              transform: 'translateX(-50%)',
              bgcolor: 'rgba(0,0,0,0.5)',
              color: 'white',
              px: 2,
              py: 0.5,
              borderRadius: 1,
              fontSize: '0.875rem',
            }}
          >
            {selectedIndex + 1} / {displayImages.length}
          </Box>
        )}
      </Box>

      {/* Миниатюры */}
      {displayImages.length > 1 && (
        <Box
          sx={{
            display: 'flex',
            gap: 1,
            overflowX: 'auto',
            pb: 1,
          }}
        >
          {displayImages.map((image, index) => (
            <Box
              key={index}
              component="img"
              src={image}
              alt={`${title} - миниатюра ${index + 1}`}
              onClick={() => handleThumbnailClick(index)}
              sx={{
                width: 80,
                height: 60,
                objectFit: 'cover',
                borderRadius: 1,
                cursor: 'pointer',
                border: index === selectedIndex ? '3px solid' : '3px solid transparent',
                borderColor: index === selectedIndex ? 'primary.main' : 'transparent',
                opacity: index === selectedIndex ? 1 : 0.7,
                transition: 'all 0.2s',
                '&:hover': { opacity: 1 },
              }}
            />
          ))}
        </Box>
      )}

      {/* Модальное окно для увеличенного просмотра */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        closeAfterTransition
      >
        <Fade in={modalOpen}>
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              maxWidth: '90vw',
              maxHeight: '90vh',
              outline: 'none',
            }}
          >
            <IconButton
              onClick={() => setModalOpen(false)}
              sx={{
                position: 'absolute',
                top: -40,
                right: 0,
                color: 'white',
              }}
            >
              <CloseIcon />
            </IconButton>
            <Box
              component="img"
              src={displayImages[selectedIndex]}
              alt={title}
              sx={{
                maxWidth: '100%',
                maxHeight: '90vh',
                borderRadius: 2,
              }}
            />
          </Box>
        </Fade>
      </Modal>
    </Box>
  );
};

export default ImageGallery;