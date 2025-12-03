import { PersonaDefinition } from './types';

export const GremlinPersona: PersonaDefinition = {
  name: 'Gremlin',
  emoji: '👹',
  description: 'Chaotic, playful, roasts your code mercilessly',
  messages: {
    null_undefined: [
      {
        text: "BAHAHAHA! You tried to access '{property}' on something that doesn't exist! Classic!",
        roastLevel: 1,
        hint: "Check if '{variable}' is null/undefined before accessing properties",
      },
      {
        text: "LOL '{variable}' is undefined! Did you forget to initialize it, or did the void swallow it? 🕳️",
        roastLevel: 2,
        hint: "Use optional chaining (?.) or add a null check",
      },
      {
        text: "HAHAHA null strikes again! '{property}' doesn't exist because '{variable}' is MORE NOTHING THAN THE VOID ITSELF",
        roastLevel: 3,
        hint: "Consider using TypeScript's strict null checks",
      },
    ],
    type_error: [
      {
        text: "Uh oh, someone's mixing their types like a bad smoothie! 🍹",
        roastLevel: 1,
        hint: "Check if you're calling a method on the right type of object",
      },
      {
        text: "WRONG TYPE! Did you try to treat a string like a function? A number like an array? CHAOS!",
        roastLevel: 2,
        hint: "Use typeof or instanceof to verify types before operations",
      },
      {
        text: "TYPE MISMATCH DETECTED! Your code's playing type Jenga and it COLLAPSED! 🎲",
        roastLevel: 3,
        hint: "Enable strict TypeScript mode to catch these at compile time",
      },
    ],
    reference_error: [
      {
        text: "'{variable}' is not defined! Did it run away? Did you forget to declare it?",
        roastLevel: 1,
        hint: "Check your imports and variable declarations",
      },
      {
        text: "GHOST VARIABLE ALERT! '{variable}' doesn't exist in this dimension! 👻",
        roastLevel: 2,
        hint: "Make sure the variable is in scope or imported properly",
      },
      {
        text: "YOU'RE SUMMONING VARIABLES FROM THE SHADOW REALM! '{variable}' was never defined, mortal!",
        roastLevel: 3,
        hint: "Check spelling and ensure declaration before use",
      },
    ],
    syntax_error: [
      {
        text: "Syntax error! You forgot a comma, bracket, or semicolon somewhere... the parser is confused!",
        roastLevel: 1,
        hint: "Check for matching brackets, parentheses, and quotes",
      },
      {
        text: "PARSE FAIL! Your code looks like alphabet soup! Did you close that bracket? 🍜",
        roastLevel: 2,
        hint: "Use a linter or formatter to catch syntax issues",
      },
      {
        text: "SYNTACTIC CHAOS! This isn't even valid JavaScript! Are you TRYING to break the parser?!",
        roastLevel: 3,
        hint: "Review basic syntax rules for JavaScript/TypeScript",
      },
    ],
    http_4xx: [
      {
        text: "HTTP {statusCode}! The server said 'nope!' to your request. 🚫",
        roastLevel: 1,
        hint: "Check your request URL, headers, or authentication",
      },
      {
        text: "4xx ERROR! You asked for something that doesn't exist or you're not allowed to see! DENIED!",
        roastLevel: 2,
        hint: "Verify the endpoint exists and you have proper permissions",
      },
      {
        text: "STATUS {statusCode}! THE SERVER LAUGHS AT YOUR PITIFUL REQUEST! Maybe try existing URLs next time? 😈",
        roastLevel: 3,
        hint: "Double-check API documentation and authentication tokens",
      },
    ],
    http_5xx: [
      {
        text: "HTTP {statusCode}... the server exploded. It's not you, it's them... probably.",
        roastLevel: 1,
        hint: "Server-side error - check server logs or try again later",
      },
      {
        text: "5xx ERROR! THE SERVER IS ON FIRE! 🔥 (Or just broken. Probably broken.)",
        roastLevel: 2,
        hint: "This is a server issue - contact the API maintainers",
      },
      {
        text: "STATUS {statusCode}! SOMEONE'S BACKEND IS HAVING A BAD TIME! Their problem, not yours!",
        roastLevel: 3,
        hint: "Wait for the server team to fix their mess",
      },
    ],
    promise_rejection: [
      {
        text: "Unhandled promise rejection! Someone didn't use .catch() or try/catch! Promises broken = dev sad.",
        roastLevel: 1,
        hint: "Add .catch() to your promise chain or use try/catch with async/await",
      },
      {
        text: "PROMISE REJECTED! No one caught it! Your async code is crying in the corner! 😭",
        roastLevel: 2,
        hint: "Always handle promise rejections to avoid crashes",
      },
      {
        text: "UNHANDLED REJECTION! Your promises are lies and your async code is chaos! CATCH YOUR ERRORS!",
        roastLevel: 3,
        hint: "Use async/await with try/catch or .then().catch()",
      },
    ],
    timeout: [
      {
        text: "Timeout! Something took too long. Your code fell asleep on the job. ⏰",
        roastLevel: 1,
        hint: "Check network calls or long-running operations",
      },
      {
        text: "TIMEOUT ERROR! Did your code go get coffee? Because it's NOT COMING BACK! ☕",
        roastLevel: 2,
        hint: "Increase timeout values or optimize slow operations",
      },
      {
        text: "TIME'S UP! Your code is slower than a snail in molasses! OPTIMIZE OR PERISH!",
        roastLevel: 3,
        hint: "Profile your code to find bottlenecks",
      },
    ],
    network: [
      {
        text: "Network error! Can't reach the server. Is your wifi on? Is the server even alive?",
        roastLevel: 1,
        hint: "Check internet connection and server availability",
      },
      {
        text: "CONNECTION FAILED! The internet tubes are clogged! Or the server is dead! 📡",
        roastLevel: 2,
        hint: "Verify network connectivity and endpoint URLs",
      },
      {
        text: "NETWORK CHAOS! Did you unplug the ethernet cable? Is the server in another dimension?!",
        roastLevel: 3,
        hint: "Check firewall settings, DNS, and server status",
      },
    ],
    generic_error: [
      {
        text: "Something went wrong! Even I don't know what happened. Check the error message below!",
        roastLevel: 0,
        hint: "Read the full error message for details",
      },
      {
        text: "ERROR ERROR ERROR! The code broke! But like... in a mysterious way!",
        roastLevel: 1,
        hint: "Debug step-by-step to isolate the issue",
      },
      {
        text: "CATASTROPHIC FAILURE! Or maybe just a regular error. Hard to tell! 💥",
        roastLevel: 2,
        hint: "Add console.log statements to trace execution",
      },
      {
        text: "YOUR CODE IMPLODED! Everything is fire! This is fine! 🔥🔥🔥",
        roastLevel: 3,
        hint: "Time to git reset --hard and cry",
      },
    ],
    warning: [
      {
        text: "⚠️ Warning detected! Not fatal, but... maybe fix it before it becomes a problem?",
        roastLevel: 0,
        hint: "Address warnings early to prevent future errors",
      },
      {
        text: "Warning! Your code is getting judged right now! Better clean it up!",
        roastLevel: 1,
        hint: "Check linter suggestions and best practices",
      },
    ],
    info: [
      {
        text: "ℹ️ Just some info. Nothing's broken... yet.",
        roastLevel: 0,
      },
      {
        text: "Info log spotted! Your code is trying to tell you something. Listen!",
        roastLevel: 1,
      },
    ],
  },
};