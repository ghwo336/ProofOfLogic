const API_BASE = 'http://localhost:3001';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
}

export function saveToken(token: string) {
  localStorage.setItem('token', token);
}

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    ...(options?.headers as Record<string, string>),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export interface ProblemResponse {
  id: string;
  title: string;
  chapter: string;
  imageUrl: string;
  content: string;
  difficulty: string;
  createdAt: string;
}

export interface SolutionResponse {
  id: string;
  userId: string;
  problemId: string;
  imageUrl: string;
  status: 'PENDING' | 'DONE' | 'ERROR';
  problem: ProblemResponse;
  result?: {
    id: string;
    solutionId: string;
    earliestErrorStep: number | null;
    feedback: string;
    summary: string;
    analysis: Array<{
      step: number;
      correct: boolean | null;
      description?: string;
    }>;
  };
}

export function getProblems(chapter?: string): Promise<ProblemResponse[]> {
  const query = chapter && chapter !== '전체' ? `?chapter=${encodeURIComponent(chapter)}` : '';
  return apiFetch(`/problems${query}`);
}

export function getProblem(id: string): Promise<ProblemResponse> {
  return apiFetch(`/problems/${id}`);
}

export async function submitSolution(problemId: string, file: File): Promise<SolutionResponse> {
  const token = getToken();
  const formData = new FormData();
  formData.append('file', file);
  formData.append('problemId', problemId);

  const res = await fetch(`${API_BASE}/solutions`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export function getSolution(id: string): Promise<SolutionResponse> {
  return apiFetch(`/solutions/${id}`);
}
