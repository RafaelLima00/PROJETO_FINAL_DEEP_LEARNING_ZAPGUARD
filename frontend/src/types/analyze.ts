export interface AnalyzeRequest {
  message: string;
}

export interface AnalyzeResponse {
  is_phishing: boolean;
  confidence: number;
  alert: string;
}
