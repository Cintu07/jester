import { Persona } from './types';
import { ClassifiedLog } from './classifier';
import { GremlinPersona, MentorPersona, RobotPersona, PersonaDefinition } from './personas';

export interface NPCResponse {
  commentary: string;
  hint?: string;
  emoji: string;
}

export class NPCEngine {
  private personas: Record<Persona, PersonaDefinition>;

  constructor() {
    this.personas = {
      gremlin: GremlinPersona,
      mentor: MentorPersona,
      robot: RobotPersona,
    };
  }

  generateResponse(
    classifiedLog: ClassifiedLog,
    persona: Persona,
    roastLevel: number
  ): NPCResponse {
    const personaDef = this.personas[persona];
    const { category, extractedDetails } = classifiedLog;

    const messages = personaDef.messages[category] || personaDef.messages.generic_error;

    const eligibleMessages = messages.filter((msg) => msg.roastLevel <= roastLevel);
    if (eligibleMessages.length === 0) {
      eligibleMessages.push(messages[0]);
    }

    const selected = eligibleMessages[Math.floor(Math.random() * eligibleMessages.length)];

    let commentary = selected.text;
    if (extractedDetails.variable) {
      commentary = commentary.replace(/{variable}/g, extractedDetails.variable);
    }
    if (extractedDetails.property) {
      commentary = commentary.replace(/{property}/g, extractedDetails.property);
    }
    if (extractedDetails.errorType) {
      commentary = commentary.replace(/{errorType}/g, extractedDetails.errorType);
    }
    if (extractedDetails.statusCode) {
      commentary = commentary.replace(/{statusCode}/g, extractedDetails.statusCode.toString());
    }

    return {
      commentary,
      hint: selected.hint,
      emoji: personaDef.emoji,
    };
  }
}