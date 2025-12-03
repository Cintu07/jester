import { ErrorCategory } from '../classifier';

export interface PersonaMessage {
  text: string;
  roastLevel: number;
  hint?: string;
}

export interface PersonaDefinition {
  name: string;
  emoji: string;
  description: string;
  messages: Record<ErrorCategory, PersonaMessage[]>;
}