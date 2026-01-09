// src/utils/api.js
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

function getToken() {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }
  return null;
}

async function authFetch(path, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };
  
  console.log('🔗 API Call:', `${API_URL}${path}`); // DEBUG
  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  
  if (!res.ok) {
    const errorText = await res.text();
    console.error('❌ API Error:', res.status, errorText); // DEBUG
    throw new Error(errorText || `HTTP ${res.status}`);
  }
  
  return res.json();
}

// ✅ FIXED: Correct job endpoints (NO extra /jobs)
export async function getJobs() {
  return authFetch("/jobs");  // NOT /jobs/jobs
}

export async function createJob(data) {
  return authFetch("/jobs", { method: "POST", body: JSON.stringify(data) });  // NOT /jobs/jobs
}

export async function updateJob(id, data) {
  return authFetch(`/jobs/${id}`, { method: "PATCH", body: JSON.stringify(data) });
}

export async function deleteJob(id) {
  return authFetch(`/jobs/${id}`, { method: "DELETE" });
}

export async function getJobApplications(jobId) {
  return authFetch(`/jobs/${jobId}/applications`);
}
