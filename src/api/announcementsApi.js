import axiosClient from './axiosClient'

export function getAnnouncements() {
  return axiosClient.get('/announcements').then((res) => res.data)
}

// An announcement may carry a link or an uploaded file (or nothing). Choosing
// one clears the other so an old value can't linger behind the scenes.
function buildAnnouncementFormData({ messageEn, messageKn, order, type, link, file, isActive = true }) {
  const formData = new FormData()
  formData.append('message[en]', messageEn)
  formData.append('message[kn]', messageKn)
  formData.append('order', String(Number(order) || 0))
  formData.append('isActive', String(Boolean(isActive)))
  formData.append('link', type === 'link' ? link.trim() : '')
  if (type === 'file') {
    if (file) formData.append('fileUrl', file)
  } else {
    formData.append('fileUrl', '')
  }
  return formData
}

export function createAnnouncement(item) {
  return axiosClient.post('/admin/announcements', buildAnnouncementFormData(item)).then((res) => res.data)
}

export function updateAnnouncement(id, item) {
  return axiosClient.put(`/admin/announcements/${id}`, buildAnnouncementFormData(item)).then((res) => res.data)
}

export function deleteAnnouncement(id) {
  return axiosClient.delete(`/admin/announcements/${id}`).then((res) => res.data)
}
