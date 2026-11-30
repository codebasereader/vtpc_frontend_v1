import axiosClient from './axiosClient'

const data = (res) => res.data

export const getGalleryAlbums = () => axiosClient.get('/gallery').then(data)
export const getGalleryAlbum = (slug) => axiosClient.get(`/gallery/${encodeURIComponent(slug)}`).then(data)

export const getAdminAlbums = () => axiosClient.get('/admin/gallery').then(data)
export const getAdminAlbum = (id) => axiosClient.get(`/admin/gallery/${id}`).then(data)
export const createAlbum = (album) => axiosClient.post('/admin/gallery', album).then(data)
export const updateAlbum = (id, album) => axiosClient.put(`/admin/gallery/${id}`, album).then(data)
export const deleteAlbum = (id) => axiosClient.delete(`/admin/gallery/${id}`).then(data)

export function addAlbumMedia(id, file) {
  const formData = new FormData()
  formData.append('file', file)
  return axiosClient.post(`/admin/gallery/${id}/media`, formData).then(data)
}
export const updateAlbumMedia = (id, mediaId, changes) =>
  axiosClient.put(`/admin/gallery/${id}/media/${mediaId}`, changes).then(data)
export const reorderAlbumMedia = (id, ids) => axiosClient.put(`/admin/gallery/${id}/media-order`, { ids }).then(data)
export const deleteAlbumMedia = (id, mediaId) => axiosClient.delete(`/admin/gallery/${id}/media/${mediaId}`).then(data)
