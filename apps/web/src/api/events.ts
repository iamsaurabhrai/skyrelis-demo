import { apiClient } from './client';

export type AgentEvent = {
  id: string;
  actionType: string;
  toolName: string;
  payload: string;
  decision: 'ALLOW' | 'BLOCK' | 'REDACT';
  riskScore: number;
  reason: string;
  createdBy: string;
  createdAt: string;
};

export type EventSummary = {
  ALLOW: number;
  BLOCK: number;
  REDACT: number;
};

export const listEvents = async (accessToken: string): Promise<AgentEvent[]> => {
  const response = await apiClient.get<AgentEvent[]>('/events', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return response.data;
};

export const getEventSummary = async (accessToken: string): Promise<EventSummary> => {
  const response = await apiClient.get<EventSummary>('/events/summary', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return response.data;
};

export const analyzeEvent = async (
  payload: { actionType: string; toolName: string; payload: string },
  accessToken: string,
): Promise<{ message: string }> => {
  const response = await apiClient.post<{ message: string }>('/events', payload, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return response.data;
};
