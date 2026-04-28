import { getToken } from "./auth.js";

const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

const authHeaders = () => ({
  Authorization: `Bearer ${getToken()}`,
  "Content-Type": "application/json",
});

async function request(path, options = {}) {
  const response = await fetch(`${BASE}${path}`, options);
  if (!response.ok) {
    let message = "Request failed";
    try {
      const data = await response.json();
      message = data.detail || data.message || message;
    } catch {
      message = response.statusText || message;
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export async function register(email, password) {
  return request("/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
}

export async function login(email, password) {
  return request("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
}

export async function submitOnboarding(data) {
  return request("/onboarding", {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
}

export async function saveCharacter(data) {
  try {
    return await request("/character", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
  } catch {
    return null;
  }
}

export async function getCharacter() {
  try {
    return await request("/character", {
      method: "GET",
      headers: authHeaders(),
    });
  } catch {
    return null;
  }
}

export async function getCourses() {
  return request("/courses", {
    method: "GET",
    headers: authHeaders(),
  });
}

export async function getSkillTree(courseId) {
  return request(`/courses/${courseId}/skill-tree`, {
    method: "GET",
    headers: authHeaders(),
  });
}

export async function getTopic(topicId) {
  return request(`/topics/${topicId}`, {
    method: "GET",
    headers: authHeaders(),
  });
}

export async function submitQuiz(topicId, answers) {
  return request(`/topics/${topicId}/submit-quiz`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ answers }),
  });
}

export async function getProgress(userId) {
  return request(`/progress/${userId}`, {
    method: "GET",
    headers: authHeaders(),
  });
}
