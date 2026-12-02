export type RequestAnalysis = {
  route: string;
  intent: string;
  steps: string[];
};

export function analyseRequest(value: string): RequestAnalysis {
  const text = value.toLowerCase();
  const data = /data|dataset|csv|missing|values|clean|analysis|analyse|анализ|дерек/.test(text);
  const hiring = /candidate|candidates|hire|hiring|recruit|vacancy|resume|cv|interview|кандидат|вакансия/.test(text);
  const civic = /campus|library|wifi|wi-fi|issue|report|problem|broken|student|университет|кітапхана|мәселе/.test(text);
  const route = data ? "DATA ANALYSIS" : hiring ? "WORKFLOW AUTOMATION" : civic ? "CIVIC SUPPORT" : "GENERAL ASSISTANT";
  const intent = data ? "Prepare and inspect a dataset" : hiring ? "Coordinate a recruitment task" : civic ? "Understand and route a local issue" : "Clarify the request before taking action";
  const steps = data
    ? ["Inspect schema and data types", "Flag missing or inconsistent values", "Prepare a reproducible analysis"]
    : hiring
    ? ["Extract role and candidate requirements", "Check required profile information", "Route to the matching workflow"]
    : civic
    ? ["Identify issue category and location", "Check for similar reports", "Send to the relevant review queue"]
    : ["Identify the user's goal", "Ask for missing context", "Choose the safest next action"];
  return { route, intent, steps };
}
