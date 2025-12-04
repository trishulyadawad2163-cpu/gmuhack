export interface AnalysisResult {
  riskScore: number;
  diagnosis: string;
  findings: string[];
  recommendations: string[];
  heatmapOverlay?: string; // CSS color string for simulated heatmap
}

export enum AppState {
  HOME = 'HOME',
  ANALYZE = 'ANALYZE',
  REPORTS = 'REPORTS',
}

export interface ChartData {
  name: string;
  value: number;
  fill: string;
}