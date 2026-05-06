const BASE = "http://localhost:5000/api";

export const api = {
  // Places
  getPlaces: () => fetch(`${BASE}/places`).then(r => r.json()),
  getPlace: (id: string) => fetch(`${BASE}/places/${id}`).then(r => r.json()),
  createPlace: (data: any) =>
    fetch(`${BASE}/places`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("adminToken")}` },
      body: JSON.stringify(data),
    }).then(r => r.json()),
  updatePlace: (id: string, data: any) =>
    fetch(`${BASE}/places/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("adminToken")}` },
      body: JSON.stringify(data),
    }).then(r => r.json()),
  deletePlace: (id: string) =>
    fetch(`${BASE}/places/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${localStorage.getItem("adminToken")}` },
    }).then(r => r.json()),

  // Comments
  getComments: (placeId: string) => fetch(`${BASE}/places/${placeId}/comments`).then(r => r.json()),

  // Notifications
  getNotifications: () =>
    fetch(`${BASE}/notifications`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("adminToken")}` },
    }).then(r => r.json()),
  markRead: (id: string) =>
    fetch(`${BASE}/notifications/${id}/read`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${localStorage.getItem("adminToken")}` },
    }).then(r => r.json()),
};
