export type RequestAnalysis = {
  route: string;
  intent: string;
  steps: string[];
};

export function analyseRequest(value: string): RequestAnalysis;
