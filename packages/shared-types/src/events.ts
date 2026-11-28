import { IssueNode, RiskAlert } from './domain';

export type SpatialSocketEvent =
  | { type: 'NODE_UPDATED'; payload: IssueNode }
  | { type: 'NODE_MOVED'; payload: { id: string; canvasX: number; canvasY: number } }
  | { type: 'RISK_ALERT_EMITTED'; payload: RiskAlert }
  | { type: 'AGENT_PROGRESS'; payload: { issueId: string; agentClient: string; message: string } };
