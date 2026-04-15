const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

async function request(path, options = {}) {
  const token = localStorage.getItem('authToken');
  const memberId = localStorage.getItem('memberId');

  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(memberId ? { 'x-member-id': memberId } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const authApi = {
  signup: (payload) => request('/signUp', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/login', { method: 'POST', body: JSON.stringify(payload) }),
  fetchPlans: () => request('/signUp/plans'),
};

export const memberApi = {
  fetchHome: () => request('/home'),
  fetchBranches: () => request('/branches'),
  fetchTrainers: (branchId) => request(`/branches/trainers${branchId ? `?branchId=${encodeURIComponent(branchId)}` : ''}`),
  fetchQrToken: (branchId) => request(`/branches/qr${branchId ? `?branchId=${encodeURIComponent(branchId)}` : ''}`),
  fetchProfile: () => request('/me'),
  fetchDietPlan: () => request('/me/diet-plan'),
  fetchMeasurements: () => request('/me/measurements'),
  updateMeasurements: (payload) => request('/me/measurements', { method: 'PUT', body: JSON.stringify(payload) }),
  fetchAttendance: () => request('/me/attendance'),
  fetchWorkoutPrograms: () => request('/workout_programs'),
};
