# API Setup Guide

## Environment Configuration

To connect to your backend API, you need to set up environment variables.

### Option 1: Create .env.local file (Recommended)

Create a `.env.local` file in your project root with:

```bash
NEXT_PUBLIC_API_BASE_URL=https://localhost:7040/api
```

### Option 2: Use the default configuration

If no environment variable is set, the app will use the default URL: `https://localhost:7040/api`

## Backend API Endpoints

The following endpoints are currently configured:

- **Resume Upload**: `POST /Resume/upload`
  - Accepts PDF/DOCX files
  - Returns AI analysis and suggestions

## Testing the Integration

1. Start your backend API at `https://localhost:7040`
2. Start the frontend with `yarn dev`
3. Navigate to the home page
4. Upload a resume file
5. The app will call the backend API and display results

## Error Handling

If the API call fails, check:
- Backend is running and accessible
- CORS is properly configured on the backend
- File format is supported (PDF/DOCX)
- Network connectivity

## Next Steps

- Implement authentication endpoints
- Add job matching functionality
- Add interview question generation
- Set up proper error handling and user feedback

