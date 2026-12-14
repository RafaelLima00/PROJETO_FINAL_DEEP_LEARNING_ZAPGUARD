import axios from 'axios';
import type { AnalyzeRequest, AnalyzeResponse } from '../types/analyze';
import { config } from '../utils/config';

const api = axios.create({
  baseURL: config.API_BASE_URL,
  timeout: config.API_TIMEOUT,
  headers: { 'Content-Type': 'application/json' },
});

export const analyzeMessage = async (request: AnalyzeRequest): Promise<AnalyzeResponse> =>
  (await api.post<AnalyzeResponse>('/api/v1/analyze', request)).data;
