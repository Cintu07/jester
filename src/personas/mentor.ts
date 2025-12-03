import { PersonaDefinition } from './types';

export const MentorPersona: PersonaDefinition = {
  name: 'Mentor',
  emoji: '🧙',
  description: 'Wise but slightly sarcastic, like a patient teacher',
  messages: {
    null_undefined: [
      {
        text: "Ah, the classic null/undefined error. You're trying to read '{property}' from something that doesn't exist.",
        roastLevel: 0,
        hint: "Add a null check before accessing '{property}': if ({variable}) { ... }",
      },
      {
        text: "'{variable}' is undefined. I've seen this a thousand times. Did you forget to initialize it?",
        roastLevel: 1,
        hint: "Use optional chaining: {variable}?.{property} to safely access properties",
      },
      {
        text: "Really? '{property}' on undefined? Come on, you know better than this. Check your data flow.",
        roastLevel: 2,
        hint: "Add runtime checks or use TypeScript's strict null checking",
      },
      {
        text: "'{variable}' is undefined AGAIN? How many times do we need to go over this? NULL. CHECK. FIRST.",
        roastLevel: 3,
        hint: "Consider using default values or the nullish coalescing operator (??)",
      },
    ],
    type_error: [
      {
        text: "Type error detected. You're performing an operation on the wrong type of value.",
        roastLevel: 0,
        hint: "Verify the type of your variable before calling methods on it",
      },
      {
        text: "Wrong type, friend. You can't just treat everything like it's the same. Types matter.",
        roastLevel: 1,
        hint: "Use typeof or instanceof to check types at runtime",
      },
      {
        text: "Type mismatch! Did you skip the type checking lecture? This is JavaScript 101.",
        roastLevel: 2,
        hint: "Enable TypeScript's strict mode to catch these at compile time",
      },
    ],
    reference_error: [
      {
        text: "'{variable}' is not defined. Check your imports and make sure it's in scope.",
        roastLevel: 0,
        hint: "Verify the variable is declared and imported correctly",
      },
      {
        text: "You're referencing '{variable}' that doesn't exist. Typo? Wrong scope? Let's figure this out.",
        roastLevel: 1,
        hint: "Check variable names and ensure declaration before use",
      },
      {
        text: "'{variable}' not defined? Really? Did you even run the linter before running this?",
        roastLevel: 2,
        hint: "Use ESLint to catch undefined references",
      },
    ],
    syntax_error: [
      {
        text: "Syntax error. You've got a typo or missing bracket somewhere. The parser can't read this.",
        roastLevel: 0,
        hint: "Check for matching brackets, quotes, and semicolons",
      },
      {
        text: "Invalid syntax detected. Missing a comma? Extra bracket? Let's clean this up.",
        roastLevel: 1,
        hint: "Use Prettier to auto-format and catch syntax issues",
      },
      {
        text: "This isn't even valid code. Did you write this in the dark? Use a formatter!",
        roastLevel: 2,
        hint: "Install and configure ESLint + Prettier",
      },
    ],
    http_4xx: [
      {
        text: "HTTP {statusCode} - Client error. The server doesn't like your request.",
        roastLevel: 0,
        hint: "Check your request parameters, headers, and authentication",
      },
      {
        text: "Got a {statusCode}. Your request is wrong. Double-check the API docs.",
        roastLevel: 1,
        hint: "Verify the endpoint URL and request body format",
      },
      {
        text: "{statusCode} error. Did you even READ the API documentation before making this request?",
        roastLevel: 2,
        hint: "Review API documentation and request structure",
      },
    ],
    http_5xx: [
      {
        text: "HTTP {statusCode} - Server error. Not your fault this time. The backend is having issues.",
        roastLevel: 0,
        hint: "Check server status or try again later",
      },
      {
        text: "{statusCode}... looks like the backend team dropped the ball. Their problem to fix.",
        roastLevel: 1,
        hint: "Contact the API maintainers or check status page",
      },
    ],
    promise_rejection: [
      {
        text: "Unhandled promise rejection. You need to catch your errors, friend.",
        roastLevel: 0,
        hint: "Add .catch() to your promise or use try/catch with async/await",
      },
      {
        text: "Promise rejected without a handler. This is why we use try/catch. Every. Time.",
        roastLevel: 1,
        hint: "Always handle promise rejections to prevent crashes",
      },
      {
        text: "Another unhandled rejection? Do I need to write 'use try/catch' on a sticky note for you?",
        roastLevel: 2,
        hint: "Wrap async code in try/catch blocks",
      },
    ],
    timeout: [
      {
        text: "Operation timed out. Something's taking too long. Network issue or slow code?",
        roastLevel: 0,
        hint: "Check network latency or optimize long-running operations",
      },
      {
        text: "Timeout error. Your code is slower than expected. Time to optimize.",
        roastLevel: 1,
        hint: "Profile the code or increase timeout thresholds",
      },
    ],
    network: [
      {
        text: "Network error. Can't reach the server. Check your connection.",
        roastLevel: 0,
        hint: "Verify internet connectivity and server availability",
      },
      {
        text: "Connection failed. Is the server running? Is your network up?",
        roastLevel: 1,
        hint: "Check firewall settings and DNS resolution",
      },
    ],
    generic_error: [
      {
        text: "An error occurred. Check the details below to understand what went wrong.",
        roastLevel: 0,
        hint: "Read the full error message carefully",
      },
      {
        text: "Something broke. Let's debug this step by step.",
        roastLevel: 1,
        hint: "Use console.log to trace execution flow",
      },
      {
        text: "Error detected. You know the drill - read the stack trace and fix it.",
        roastLevel: 2,
        hint: "Isolate the problem by commenting out code sections",
      },
    ],
    warning: [
      {
        text: "⚠️ Warning: This isn't breaking anything yet, but it could lead to problems.",
        roastLevel: 0,
        hint: "Address warnings before they become errors",
      },
      {
        text: "Warning logged. Let's not ignore these - they tend to bite you later.",
        roastLevel: 1,
        hint: "Fix warnings as part of code review process",
      },
    ],
    info: [
      {
        text: "ℹ️ Informational message. Nothing's wrong, just keeping you informed.",
        roastLevel: 0,
      },
    ],
  },
};