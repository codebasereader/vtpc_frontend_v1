import axiosClient from './axiosClient'

export function getRtiMenus() {
  return axiosClient.get('/rti-menus').then((res) => res.data)
}

// A menu entry opens either a link or an uploaded file, never both: choosing
// one clears the other so an old value can't linger behind the scenes.
function buildRtiMenuFormData({ titleEn, titleKn, order, type, link, file }) {
  const formData = new FormData()
  formData.append('title[en]', titleEn)
  formData.append('title[kn]', titleKn)
  formData.append('order', String(Number(order) || 0))
  if (type === 'link') {
    formData.append('link', link.trim())
    formData.append('fileUrl', '')
  } else {
    formData.append('link', '')
    if (file) formData.append('fileUrl', file)
  }
  return formData
}

export function createRtiMenu(item) {
  return axiosClient.post('/admin/rti-menus', buildRtiMenuFormData(item)).then((res) => res.data)
}

export function updateRtiMenu(id, item) {
  return axiosClient.put(`/admin/rti-menus/${id}`, buildRtiMenuFormData(item)).then((res) => res.data)
}

export function deleteRtiMenu(id) {
  return axiosClient.delete(`/admin/rti-menus/${id}`).then((res) => res.data)
}
