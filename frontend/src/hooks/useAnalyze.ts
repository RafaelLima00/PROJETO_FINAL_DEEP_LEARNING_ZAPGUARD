import axios from 'axios';
import { useCallback, useState } from 'react';
import { analyzeMessage } from '../api/analyze.api';
import type { AnalyzeResponse } from '../types/analyze';
import { config } from '../utils/config';

interface UseAnalyzeState {
  data: AnalyzeResponse | null;
  loading: boolean;
  error: { status: number } | null;
}

export const useAnalyze = () => {
  const [state, setState] = useState<UseAnalyzeState>({
    data: null,
    loading: false,
    error: null,
  });

  const analyze = useCallback(async (message: string): Promise<void> => {
    setState({ data: null, loading: true, error: null });

    try {
      const response = await analyzeMessage({ message });
      setState({ data: response, loading: false, error: null });
    } catch (error) {
      if (config.ENABLE_DEBUG) console.error('Falha ao analisar mensagem:', error);
      setState({
        data: null,
        loading: false,
        error: {
          status: axios.isAxiosError(error) ? error.response?.status ?? 0 : 500,
        },
      });
    }
  }, []);

  const reset = useCallback(() => {
    setState({ data: null, loading: false, error: null });
  }, []);

  return {
    ...state,
    analyze,
    reset,
  };
};
