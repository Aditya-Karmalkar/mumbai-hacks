// PipeShift AI Client (OpenAI-compatible API for Neysa AI)

export interface PipeShiftMessage {
  role: 'system' | 'user' | 'assistant';
  content: string | PipeShiftContent[];
}

export interface PipeShiftContent {
  type: 'text' | 'image_url';
  text?: string;
  image_url?: {
    url: string;
  };
}

export interface PipeShiftRequest {
  model: string;
  messages: PipeShiftMessage[];
  stream?: boolean;
  temperature?: number;
  top_p?: number;
  max_tokens?: number;
  stop?: string[];
}

export interface PipeShiftResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string | null;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export interface PipeShiftStreamChunk {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    delta: {
      role?: string;
      content?: string;
    };
    finish_reason: string | null;
  }>;
}

export class PipeShiftClient {
  private apiKey: string;
  private apiUrl: string;
  private possibleEndpoints: string[];

  constructor(apiKey: string = process.env.PIPESHIFT_API_KEY || '', apiUrl?: string) {
    if (!apiKey) {
      throw new Error('PIPESHIFT_API_KEY environment variable is required');
    }
    this.apiKey = apiKey;
    this.apiUrl = apiUrl || process.env.PIPESHIFT_API_URL || '';
    
    // Parse comma-separated endpoints from env variable
    if (this.apiUrl && this.apiUrl.includes(',')) {
      this.possibleEndpoints = this.apiUrl.split(',').map(url => url.trim()).filter(Boolean);
    } else if (this.apiUrl) {
      this.possibleEndpoints = [this.apiUrl];
    } else {
      // Fallback to default endpoints
      this.possibleEndpoints = [
        'https://api.pipeshift.ai/v1',
        'https://api.neysa.ai/v1',
        'https://api.pipeshift.io/v1',
        'https://api.pipeshift.com/v1',
        'https://neysa.pipeshift.com/v1',
      ];
    }

    console.log(`[PipeShift] Will try ${this.possibleEndpoints.length} endpoints:`, this.possibleEndpoints);
  }

  private getHeaders() {
    return {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json',
    };
  }

  async chat(request: PipeShiftRequest): Promise<PipeShiftResponse> {
    let lastError: Error | null = null;

    for (const endpoint of this.possibleEndpoints) {
      try {
        console.log('[PipeShift] Trying endpoint:', `${endpoint}/chat/completions`);

        const response = await fetch(`${endpoint}/chat/completions`, {
          method: 'POST',
          headers: this.getHeaders(),
          body: JSON.stringify(request),
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error('[PipeShift] Error:', {
            endpoint,
            status: response.status,
            body: errorText,
          });
          
          // If we get a 404 or connection error, try next endpoint
          if (response.status === 404 || response.status === 503) {
            lastError = new Error(`Endpoint ${endpoint} not found or unavailable`);
            continue;
          }
          
          throw new Error(`PipeShift API error (${response.status}): ${errorText}`);
        }

        // Success! Store this endpoint for future use
        console.log('[PipeShift] ✅ Connected successfully to:', endpoint);
        this.apiUrl = endpoint;
        return response.json();
      } catch (error) {
        console.error(`[PipeShift] Failed to connect to ${endpoint}:`, error);
        lastError = error as Error;
        // Try next endpoint
        continue;
      }
    }

    // All endpoints failed
    throw new Error(
      `Failed to connect to PipeShift API. Tried ${this.possibleEndpoints.length} endpoints. ` +
      `Last error: ${lastError?.message}. Please verify the API endpoint URL at https://dashboard.pipeshift.com/docs`
    );
  }

  async *chatStream(request: PipeShiftRequest): AsyncGenerator<PipeShiftStreamChunk> {
    let lastError: Error | null = null;

    for (const endpoint of this.possibleEndpoints) {
      try {
        console.log('[PipeShift] Trying stream endpoint:', `${endpoint}/chat/completions`);

        const response = await fetch(`${endpoint}/chat/completions`, {
          method: 'POST',
          headers: this.getHeaders(),
          body: JSON.stringify({ ...request, stream: true }),
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error('[PipeShift] Stream error:', {
            endpoint,
            status: response.status,
            body: errorText,
          });
          
          // If we get a 404 or connection error, try next endpoint
          if (response.status === 404 || response.status === 503) {
            lastError = new Error(`Endpoint ${endpoint} not found or unavailable`);
            continue;
          }
          
          throw new Error(`PipeShift API error (${response.status}): ${errorText}`);
        }

        if (!response.body) {
          throw new Error('Response body is null');
        }

        // Success! Store this endpoint for future use
        console.log('[PipeShift] ✅ Stream connected successfully to:', endpoint);
        this.apiUrl = endpoint;

        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const text = decoder.decode(value, { stream: true });
            const lines = text.split('\n');

            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const data = line.slice(6).trim();
                if (data === '[DONE]') break;
                if (data) {
                  try {
                    yield JSON.parse(data);
                  } catch (e) {
                    console.error('[PipeShift] Failed to parse chunk:', data);
                  }
                }
              }
            }
          }
          return; // Successfully streamed
        } finally {
          reader.releaseLock();
        }
      } catch (error) {
        console.error(`[PipeShift] Failed to stream from ${endpoint}:`, error);
        lastError = error as Error;
        // Try next endpoint
        continue;
      }
    }

    // All endpoints failed
    throw new Error(
      `Failed to connect to PipeShift API. Tried ${this.possibleEndpoints.length} endpoints. ` +
      `Last error: ${lastError?.message}. Please verify the API endpoint URL at https://dashboard.pipeshift.com/docs`
    );
  }
}