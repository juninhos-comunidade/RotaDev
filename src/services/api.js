const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

// Mapeia o formData da NewTrailPage (camelCase) para o schema do backend (snake_case).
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
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao gerar a trilha.`);
  }

  return response.json();
}
