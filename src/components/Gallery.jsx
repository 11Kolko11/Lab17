import React, { useState, useEffect } from 'react';
import { fetchPhotos } from '../api/photosApi';

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getPhotos = async () => {
      setLoading(true);
      try {
        const data = await fetchPhotos(page, 4);
        setPhotos(data);
      } catch (error) {
        console.error("Error loading photos:", error);
      }
      setLoading(false);
    };
    getPhotos();
  }, [page]);

  return (
    <div className="flex flex-col items-center p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-10 text-gray-800">API Галерея (Сторінка {page})</h1>

      {loading ? (
        <p className="text-xl text-blue-600 animate-pulse">Завантаження...</p>
      ) : (

        <div className="flex flex-row gap-4 mb-12 w-full max-w-7xl justify-center items-stretch">
          {photos.map((photo) => (

            <div key={photo.id} className="w-1/4 border p-3 rounded-2xl shadow-xl bg-white flex flex-col justify-between">
              

              <div className="aspect-square w-full overflow-hidden rounded-xl border border-gray-100">
                <img 
                  src={photo.download_url} 
                  alt={photo.author} 
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>


              <p className="mt-4 text-center text-sm font-semibold italic text-gray-600 truncate p-1">
                Autor: {photo.author}
              </p>
            </div>
          ))}
        </div>
      )}


      <div className="flex gap-4">
        <button 
          onClick={() => setPage(p => Math.max(p - 1, 1))}
          disabled={page === 1}
          className="bg-gray-800 text-white px-8 py-3 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-950 transition-colors shadow-md"
        >
          ← Попередні
        </button>
        <button 
          onClick={() => setPage(p => p + 1)}
          className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-md"
        >
          Наступні →
        </button>
      </div>
    </div>
  );
};

export default Gallery;