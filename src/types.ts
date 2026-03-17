export interface SyntheticUser {
  archetype: string;
  reaction: string;
  trustLevel: number; // 0-100
}

export interface AnalysisResponse {
  factCheckResult: string;
  sourceType: string;
  credibilityScore: number;
  syntheticUsers: SyntheticUser[];
  error?: string;
}
