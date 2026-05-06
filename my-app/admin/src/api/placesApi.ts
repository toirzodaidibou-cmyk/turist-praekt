import type { Place, Comment, DashboardStats } from '../types';

const BASE_URL = 'http://localhost:5000/api';
const ADMIN_TOKEN = 'admin-token-123';

const authHeaders = () => ({
  Authorization: `Bearer ${ADMIN_TOKEN}`,
});

// ───── PLACES ─────
export async function fetchPlaces(): Promise<Place[]> {
  const res = await fetch(`${BASE_URL}/places`);
  if (!res.ok) throw new Error('Failed to fetch places');
  return res.json();
}

export async function fetchPlaceById(id: string): Promise<Place> {
  const res = await fetch(`${BASE_URL}/places/${id}`);
  if (!res.ok) throw new Error('Place not found');
  return res.json();
}

export async function createPlace(formData: FormData): Promise<Place> {
  const res = await fetch(`${BASE_URL}/places`, {
    method: 'POST',
    headers: authHeaders(),
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed to create place');
  return data;
}

export async function updatePlace(id: string, formData: FormData): Promise<Place> {
  const res = await fetch(`${BASE_URL}/places/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed to update place');
  return data;
}

export async function deletePlace(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/places/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete place');
}

// ───── STATS ─────
export async function fetchDashboardStats(): Promise<DashboardStats> {
  const res = await fetch(`${BASE_URL}/places/stats/dashboard`, {
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
}

// ───── COMMENTS ─────
export async function fetchComments(placeId: string): Promise<Comment[]> {
  const res = await fetch(`${BASE_URL}/places/${placeId}/comments`);
  if (!res.ok) throw new Error('Failed to fetch comments');
  return res.json();
}

export async function deleteComment(placeId: string, commentId: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/places/${placeId}/comments/${commentId}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete comment');
}
