import { API_CONFIG, ENDPOINTS } from '@/globals/endpoints';

class ApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_CONFIG.BASE_URL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, defaultOptions);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Handle empty responses
      const text = await response.text();
      if (!text) {
        return {} as T;
      }

      return JSON.parse(text) as T;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Resume upload endpoint
  async uploadResume(file: File): Promise<any> {
    const formData = new FormData();
    formData.append('file', file);

    // Ensure endpoint is defined
    if (!ENDPOINTS.API.RESUME.UPLOAD) {
      throw new Error('Resume upload endpoint is not defined');
    }

    const url = `${this.baseUrl}${ENDPOINTS.API.RESUME.UPLOAD}`;
    console.log('🔍 Debug URL construction:');
    console.log('  - baseUrl:', this.baseUrl);
    console.log('  - endpoint:', ENDPOINTS.API.RESUME.UPLOAD);
    console.log('  - final URL:', url);
    console.log('Attempting to upload to:', url);
    console.log('File being uploaded:', file.name, file.type, file.size);

    try {
      const response = await fetch(url, {
        method: 'POST',
        body: formData,
        // Don't set Content-Type header for FormData, let the browser set it
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Upload failed with status:', response.status);
        console.error('Error response:', errorText);
        throw new Error(`Upload failed: ${response.status} - ${errorText}`);
      }

      const text = await response.text();
      console.log('Response text:', text);
      
      if (!text) {
        return {};
      }

      return JSON.parse(text);
    } catch (error) {
      console.error('Fetch error details:', error);
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Network error: Unable to connect to the backend API. Please check if the backend is running and accessible.');
      }
      throw error;
    }
  }

  // Job matching endpoint
  async compareJob(resumeText: string, jobDescription: string): Promise<any> {
    const url = `${this.baseUrl}/Job/compare`;
    console.log('🔍 Job matching URL:', url);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeText,
          jobDescription
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Job matching failed: ${response.status} - ${errorText}`);
      }

      const result = await response.json();
      console.log('Job matching result:', result);
      return result;
    } catch (error) {
      console.error('Job matching error:', error);
      throw error;
    }
  }

  // Interview questions endpoint
  async generateInterviewQuestions(resumeText: string, targetRole: string): Promise<any> {
    const url = `${this.baseUrl}/Interview/questions`;
    console.log('🔍 Interview questions URL:', url);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeText,
          targetRole
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Interview questions failed: ${response.status} - ${errorText}`);
      }

      const result = await response.json();
      console.log('Interview questions result:', result);
      return result;
    } catch (error) {
      console.error('Interview questions error:', error);
      throw error;
    }
  }

  // Generic GET request
  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  // Generic POST request
  async post<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Generic PUT request
  async put<T>(endpoint: string, data: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Generic DELETE request
  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }


}

export const apiService = new ApiService();
export default apiService;
