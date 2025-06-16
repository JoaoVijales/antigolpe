interface ApiFetchOptions {
  method?: string;
  body?: string;
  headers?: Record<string, string>;
}

export class ApiService {
  static async apiFetch(url: string, options: ApiFetchOptions = {}): Promise<unknown> {
    const defaultHeaders = {
      'Content-Type': 'application/json',
    };

    const response = await fetch(url, {
      ...options,
      credentials: "include",
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`Erro na requisição: ${response.statusText}`);
    }

    return response.json();
  }
}