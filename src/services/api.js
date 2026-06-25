import { supabase } from "../lib/supabase.js";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";


async function authHeaders() {
  const { data: { session } } = await supabase.auth.getSession();

  if (!session?.access_token) {
    throw new Error("Você precisa estar logado.");
  }

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${session.access_token}`,
  };
}


export async function syncProfile(displayName) {
  const response = await fetch(`${API_BASE_URL}/profile/sync`, {
    method: "POST",
    headers: await authHeaders(),
    body: JSON.stringify({ display_name: displayName || null }),
  });

  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao sincronizar o perfil.`);
  }

  return response.json();
}


export async function saveOnboarding(answers) {
  const payload = {
    level: answers.level,
    goal: answers.goal,
    areas: answers.areas,
    technologies: answers.technologies,
    study_time: answers.studyTime,
    learning_style: answers.learningStyle,
    extra_context: answers.extraContext || "",
  };

  const response = await fetch(`${API_BASE_URL}/onboarding`, {
    method: "POST",
    headers: await authHeaders(),
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao salvar o onboarding.`);
  }

  return response.json();
}


export async function generateTrail(formData) {
  const payload = {
    goal: formData.goal,
    level: formData.level,
    technologies: formData.technologies,
    study_time: formData.studyTime,
    learning_style: formData.learningStyle,
    extra_context: formData.extraContext || "",
  };

  const response = await fetch(`${API_BASE_URL}/trails/generate`, {
    method: "POST",
    headers: await authHeaders(),
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao gerar a trilha.`);
  }

  return response.json();
}


export async function getMyTrail() {
  const response = await fetch(`${API_BASE_URL}/trails/me`, {
    headers: await authHeaders(),
  });

  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao buscar a trilha.`);
  }

  return response.json();
}


export async function completeModule(moduleId) {
  const response = await fetch(
    `${API_BASE_URL}/trails/modules/${moduleId}/complete`,
    {
      method: "PATCH",
      headers: await authHeaders(),
    },
  );

  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao concluir a etapa.`);
  }

  return response.json();
}


export async function getAllTrails() {
  const response = await fetch(`${API_BASE_URL}/trails`, {
    headers: await authHeaders(),
  });

  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao buscar trilhas.`);
  }

  return response.json();
}


export async function activateTrail(trailId) {
  const response = await fetch(`${API_BASE_URL}/trails/${trailId}/activate`, {
    method: "POST",
    headers: await authHeaders(),
  });

  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao ativar a trilha.`);
  }

  return response.json();
}


export async function getUserInterests() {
  const response = await fetch(`${API_BASE_URL}/interesses/`, {
    headers: await authHeaders(),
  });

  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao buscar interesses.`);
  }

  return response.json();
}
