export type ErrorCategory =
  | 'null_undefined'
  | 'type_error'
  | 'reference_error'
  | 'syntax_error'
  | 'http_4xx'
  | 'http_5xx'
  | 'promise_rejection'
  | 'timeout'
  | 'network'
  | 'generic_error'
  | 'warning'
  | 'info';

export interface ClassifiedLog {
  category: ErrorCategory;
  severity: 'error' | 'warning' | 'info';
  originalMessage: string;
  extractedDetails: {
    variable?: string;
    property?: string;
    errorType?: string;
    statusCode?: number;
    file?: string;
    line?: number;
  };
}

export class Classifier {
  classify(message: string, severity: 'error' | 'warning' | 'info'): ClassifiedLog {
    const lowerMsg = message.toLowerCase();
    const details: ClassifiedLog['extractedDetails'] = {};

    // Extract file and line if present
    const fileMatch = message.match(/([^\s]+\.(ts|js|tsx|jsx)):(\d+):(\d+)/);
    if (fileMatch) {
      details.file = fileMatch[1];
      details.line = parseInt(fileMatch[3], 10);
    }

    // Null/Undefined errors
    if (
      lowerMsg.includes('cannot read prop') ||
      lowerMsg.includes('undefined') ||
      lowerMsg.includes('null') ||
      lowerMsg.includes('is not defined')
    ) {
      const varMatch = message.match(/'([^']+)'/);
      if (varMatch) {
        details.variable = varMatch[1];
      }
      
      const propMatch = message.match(/property '([^']+)'/);
      if (propMatch) {
        details.property = propMatch[1];
      }

      return {
        category: 'null_undefined',
        severity,
        originalMessage: message,
        extractedDetails: details,
      };
    }

    // TypeError
    if (lowerMsg.includes('typeerror')) {
      details.errorType = 'TypeError';
      return {
        category: 'type_error',
        severity,
        originalMessage: message,
        extractedDetails: details,
      };
    }

    // ReferenceError
    if (lowerMsg.includes('referenceerror')) {
      details.errorType = 'ReferenceError';
      const varMatch = message.match(/([a-zA-Z_$][a-zA-Z0-9_$]*) is not defined/);
      if (varMatch) {
        details.variable = varMatch[1];
      }
      return {
        category: 'reference_error',
        severity,
        originalMessage: message,
        extractedDetails: details,
      };
    }

    // SyntaxError
    if (lowerMsg.includes('syntaxerror')) {
      details.errorType = 'SyntaxError';
      return {
        category: 'syntax_error',
        severity,
        originalMessage: message,
        extractedDetails: details,
      };
    }

    // HTTP errors
    const httpMatch = message.match(/\b([4-5]\d{2})\b/);
    if (httpMatch) {
      const statusCode = parseInt(httpMatch[1], 10);
      details.statusCode = statusCode;
      return {
        category: statusCode >= 500 ? 'http_5xx' : 'http_4xx',
        severity,
        originalMessage: message,
        extractedDetails: details,
      };
    }

    // Promise rejection
    if (lowerMsg.includes('unhandled') && lowerMsg.includes('rejection')) {
      return {
        category: 'promise_rejection',
        severity,
        originalMessage: message,
        extractedDetails: details,
      };
    }

    // Timeout
    if (lowerMsg.includes('timeout') || lowerMsg.includes('timed out')) {
      return {
        category: 'timeout',
        severity,
        originalMessage: message,
        extractedDetails: details,
      };
    }

    // Network
    if (
      lowerMsg.includes('network') ||
      lowerMsg.includes('fetch') ||
      lowerMsg.includes('econnrefused') ||
      lowerMsg.includes('enotfound')
    ) {
      return {
        category: 'network',
        severity,
        originalMessage: message,
        extractedDetails: details,
      };
    }

    if (severity === 'warning') {
      return {
        category: 'warning',
        severity,
        originalMessage: message,
        extractedDetails: details,
      };
    }

    if (severity === 'info') {
      return {
        category: 'info',
        severity,
        originalMessage: message,
        extractedDetails: details,
      };
    }

    return {
      category: 'generic_error',
      severity,
      originalMessage: message,
      extractedDetails: details,
    };
  }
}