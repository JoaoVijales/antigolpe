import { backendService } from './backendService';

interface ContactResponse {
  success: boolean;
  message: string;
}

export const contactService = {
  async sendContactEmail(email: string): Promise<ContactResponse> {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error('Erro ao enviar email');
      }

      return {
        success: true,
        message: 'Email enviado com sucesso!'
      };
    } catch (error) {
      console.error('Erro ao enviar email:', error);
      return {
        success: false,
        message: 'Erro ao enviar email. Por favor, tente novamente.'
      };
    }
  }
}; 