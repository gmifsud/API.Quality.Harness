export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface TestExecutionRequest {
  targetUrl: string;
  httpMethod: HttpMethod;
  payloadJson: string;
  headers: Record<string, string>;
}

export interface TestExecutionResult {
  isSuccess: boolean;
  statusCode: number;
  responseBody: string;
  elapsedMilliseconds: number;
  errorMessage?: string;
}

export interface BatchExecutionSummary {
  isSuccess: boolean;
  totalElapsedMilliseconds: number;
  successfulRuns: TestExecutionResult[];
  failedRuns: TestExecutionResult[];
}
