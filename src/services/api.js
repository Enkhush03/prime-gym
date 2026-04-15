const API_BASE_URL = 'http://localhost:8080';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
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
  fetchTrainers: () => request('/branches/trainers'),
  fetchQrToken: () => request('/branches/qr'),
  fetchProfile: () => request('/me'),
  fetchMeasurements: () => request('/me/measurements'),
  updateMeasurements: (payload) => request('/me/measurements', { method: 'PUT', body: JSON.stringify(payload) }),
  fetchAttendance: () => request('/me/attendance'),
  fetchWorkoutPrograms: () => request('/workout_programs'),
};
