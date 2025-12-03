import { PersonaDefinition } from './types';

export const RobotPersona: PersonaDefinition = {
  name: 'Robot',
  emoji: '🤖',
  description: 'Dry, deadpan, clinical analysis with robotic humor',
  messages: {
    null_undefined: [
      {
        text: "ERROR CODE: NULL_REFERENCE. Property '{property}' accessed on undefined entity '{variable}'. Illogical.",
        roastLevel: 0,
        hint: "SUGGESTION: Implement null-checking protocol before property access",
      },
      {
        text: "ANALYSIS: '{variable}' equals undefined. Cannot compute '{property}'. Human error detected.",
        roastLevel: 1,
        hint: "RECOMMENDATION: Deploy optional chaining syntax: {variable}?.{property}",
      },
      {
        text: "CRITICAL FLAW: Attempting to read '{property}' from void. This unit questions your debugging subroutines.",
        roastLevel: 2,
        hint: "DIRECTIVE: Initialize variables before access. This is basic programming logic.",
      },
      {
        text: "NULL POINTER EXCEPTION. '{variable}' does not exist in memory. This unit is... disappointed.",
        roastLevel: 3,
        hint: "SYSTEM ALERT: Implement TypeScript strict mode to prevent future null failures",
      },
    ],
    type_error: [
      {
        text: "TYPE MISMATCH DETECTED. Operation attempted on incompatible data type.",
        roastLevel: 0,
        hint: "SOLUTION: Verify variable type before operation execution",
      },
      {
        text: "INVALID TYPE OPERATION. Expected type X, received type Y. Calculations cannot proceed.",
        roastLevel: 1,
        hint: "ADVISORY: Implement type guards using typeof or instanceof",
      },
      {
        text: "TYPE ERROR ENCOUNTERED. Human disregard for type safety protocols noted in database.",
        roastLevel: 2,
        hint: "RECOMMENDATION: Enable strict TypeScript compilation flags",
      },
    ],
    reference_error: [
      {
        text: "REFERENCE NOT FOUND. Variable '{variable}' does not exist in current scope.",
        roastLevel: 0,
        hint: "DIAGNOSTIC: Check variable declaration and import statements",
      },
      {
        text: "UNDEFINED REFERENCE: '{variable}'. This unit cannot locate symbol in memory space.",
        roastLevel: 1,
        hint: "ANALYSIS: Verify spelling and scope accessibility",
      },
      {
        text: "'{variable}' NOT FOUND IN REGISTRY. Did you forget to declare it? *robotic sigh*",
        roastLevel: 2,
        hint: "ADVICE: Run static analysis tools to catch undefined references",
      },
    ],
    syntax_error: [
      {
        text: "SYNTAX VIOLATION. Parser unable to interpret code structure.",
        roastLevel: 0,
        hint: "INSTRUCTION: Verify bracket matching and statement termination",
      },
      {
        text: "PARSING FAILURE. Code does not conform to language specification. Reviewing... Reviewing...",
        roastLevel: 1,
        hint: "SUGGESTION: Deploy automated formatter (Prettier) to fix syntax",
      },
      {
        text: "SYNTAX ERROR. This code is not valid JavaScript. This unit is confused. Humans are confusing.",
        roastLevel: 2,
        hint: "URGENT: Review language syntax documentation immediately",
      },
    ],
    http_4xx: [
      {
        text: "HTTP STATUS {statusCode}: CLIENT ERROR. Request malformed or unauthorized.",
        roastLevel: 0,
        hint: "PROTOCOL: Verify request headers, authentication, and parameters",
      },
      {
        text: "ERROR {statusCode} RECEIVED. Server rejected your request. Request parameters: INVALID.",
        roastLevel: 1,
        hint: "ACTION REQUIRED: Consult API documentation for correct request format",
      },
      {
        text: "STATUS {statusCode}: ACCESS DENIED. Server response: 'Your request is bad and you should feel bad.'",
        roastLevel: 2,
        hint: "ANALYSIS: Verify credentials and endpoint existence",
      },
    ],
    http_5xx: [
      {
        text: "HTTP STATUS {statusCode}: SERVER ERROR. Remote system malfunction detected.",
        roastLevel: 0,
        hint: "STATUS: Server-side failure. Retry operation or contact system administrator",
      },
      {
        text: "ERROR {statusCode}. Backend systems offline. This unit calculates: NOT YOUR FAULT (probably).",
        roastLevel: 1,
        hint: "WAITING MODE: Check server status page or retry later",
      },
    ],
    promise_rejection: [
      {
        text: "UNHANDLED PROMISE REJECTION. Asynchronous operation failed without error handler.",
        roastLevel: 0,
        hint: "PROTOCOL VIOLATION: Implement .catch() or try/catch for async operations",
      },
      {
        text: "ASYNC ERROR UNHANDLED. Promise rejected. No handler detected. *calculating frustration levels*",
        roastLevel: 1,
        hint: "MANDATORY: All promises must have rejection handlers",
      },
      {
        text: "PROMISE FAILURE. No error handling found. This is why async/await needs try/catch. ALWAYS.",
        roastLevel: 2,
        hint: "SYSTEM MANDATE: Wrap async code in try/catch blocks",
      },
    ],
    timeout: [
      {
        text: "TIMEOUT EXCEPTION. Operation exceeded maximum duration threshold.",
        roastLevel: 0,
        hint: "DIAGNOSTIC: Check network latency or optimize slow operations",
      },
      {
        text: "OPERATION TIMEOUT. Process duration: EXCESSIVE. Optimization required.",
        roastLevel: 1,
        hint: "RECOMMENDATION: Profile code or increase timeout configuration",
      },
      {
        text: "TIME LIMIT EXCEEDED. This unit has been waiting for... *calculating*... TOO LONG.",
        roastLevel: 2,
        hint: "ALERT: Improve algorithm efficiency or increase timeout settings",
      },
    ],
    network: [
      {
        text: "NETWORK CONNECTION FAILURE. Unable to establish communication with remote host.",
        roastLevel: 0,
        hint: "TROUBLESHOOTING: Verify network connectivity and server availability",
      },
      {
        text: "CONNECTION ERROR. Network path unavailable. Is server online? Is internet connected?",
        roastLevel: 1,
        hint: "CHECK: DNS resolution, firewall rules, and server status",
      },
      {
        text: "NETWORK FAILURE. This unit cannot reach destination. Cables unplugged? Server in different universe?",
        roastLevel: 2,
        hint: "INVESTIGATE: All network layers from physical to application",
      },
    ],
    generic_error: [
      {
        text: "GENERIC ERROR DETECTED. Details unknown. Analyzing error message required.",
        roastLevel: 0,
        hint: "INSTRUCTION: Review complete error message for specifics",
      },
      {
        text: "UNKNOWN ERROR OCCURRED. This unit recommends systematic debugging approach.",
        roastLevel: 1,
        hint: "METHOD: Isolate error through binary search of code execution",
      },
      {
        text: "ERROR STATE ACHIEVED. Nature: UNKNOWN. This unit suggests... turning it off and on again?",
        roastLevel: 2,
        hint: "FALLBACK: Add logging statements to trace execution path",
      },
      {
        text: "CATASTROPHIC FAILURE. Everything is broken. This unit's circuits are... concerned.",
        roastLevel: 3,
        hint: "EMERGENCY PROTOCOL: git reset --hard && npm install",
      },
    ],
    warning: [
      {
        text: "⚠️ WARNING LOGGED. Non-critical issue detected. Recommend resolution before escalation.",
        roastLevel: 0,
        hint: "ADVISORY: Address warnings to prevent future errors",
      },
      {
        text: "WARNING STATE. This unit notes: Warnings ignored today = Errors debugged tomorrow.",
        roastLevel: 1,
        hint: "BEST PRACTICE: Fix warnings during code review",
      },
    ],
    info: [
      {
        text: "ℹ️ INFORMATION LOG. No action required. System status: NOMINAL.",
        roastLevel: 0,
      },
      {
        text: "INFO: Status update received. This unit acknowledges your log entry.",
        roastLevel: 0,
      },
    ],
  },
};