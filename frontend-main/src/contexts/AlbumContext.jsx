// AlbumContext.jsx
import React, { createContext, useContext, useState } from 'react';

const AlbumContext = createContext();

export const useAlbums = () => {
  const context = useContext(AlbumContext);
  if (!context) {
    throw new Error('useAlbums must be used within an AlbumProvider');
  }
  return context;
};

export const AlbumProvider = ({ children }) => {
  const [albums, setAlbums] = useState([]);

  const addAlbum = (newAlbum) => {
    const albumWithId = {
      ...newAlbum,
      id: Date.now().toString(),
      images: [],
      videos: [],
      createdAt: new Date().toISOString(),
      clicks: '0 clicks this month'
    };
    setAlbums(prev => [...prev, albumWithId]);
    return albumWithId.id;
  };

  const deleteAlbum = (albumId) => {
    setAlbums(prev => prev.filter(album => album.id !== albumId));
  };

  const updateAlbum = (albumId, updates) => {
    setAlbums(prev => prev.map(album => 
      album.id === albumId ? { ...album, ...updates } : album
    ));
  };

  const addMediaToAlbum = (albumId, mediaItem, mediaType) => {
    setAlbums(prev => prev.map(album => {
      if (album.id === albumId) {
        const updatedAlbum = { ...album };
        if (mediaType === 'image') {
          updatedAlbum.images = [...(updatedAlbum.images || []), mediaItem];
        } else if (mediaType === 'video') {
          updatedAlbum.videos = [...(updatedAlbum.videos || []), mediaItem];
        }
        return updatedAlbum;
      }
      return album;
    }));
  };

  const removeMediaFromAlbum = (albumId, mediaIndex, mediaType) => {
    setAlbums(prev => prev.map(album => {
      if (album.id === albumId) {
        const updatedAlbum = { ...album };
        if (mediaType === 'image') {
          updatedAlbum.images = updatedAlbum.images.filter((_, index) => index !== mediaIndex);
        } else if (mediaType === 'video') {
          updatedAlbum.videos = updatedAlbum.videos.filter((_, index) => index !== mediaIndex);
        }
        return updatedAlbum;
      }
      return album;
    }));
  };

  const getAlbumById = (albumId) => {
    return albums.find(album => album.id === albumId);
  };

  return (
    <AlbumContext.Provider value={{
      albums,
      addAlbum,
      deleteAlbum,
      updateAlbum,
      addMediaToAlbum,
      removeMediaFromAlbum,
      getAlbumById
    }}>
      {children}
    </AlbumContext.Provider>
  );
};