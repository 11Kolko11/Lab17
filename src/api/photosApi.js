export const fetchPhotos = async (page, limit = 4) => {
  const response = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
  if (!response.ok) throw new Error("Помилка завантаження");
  return await response.json();
};