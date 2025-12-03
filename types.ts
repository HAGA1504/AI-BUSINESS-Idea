export interface BusinessIdea {
  name: string;
  description: string;
  marketPotential: string;
  aiStack: string;
}

export interface LaunchPlan {
  content: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}