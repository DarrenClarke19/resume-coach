# API Connection Troubleshooting Guide

## Common Issues and Solutions

### 1. Backend Not Running
**Symptoms:** "Network error: Unable to connect to the backend API"
**Solution:** 
- Ensure your ASP.NET Core backend is running
- Check if it's accessible at `https://localhost:7040`
- Verify the port number in your backend configuration

### 2. CORS Issues
**Symptoms:** "Upload failed: 405 Method Not Allowed" or "Upload failed: 403 Forbidden"
**Solution:**
- Ensure CORS is properly configured in your backend
- Add this to your `Program.cs`:
```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// And in the app configuration:
app.UseCors("AllowAll");
```

### 3. Wrong Endpoint Path
**Symptoms:** "Upload failed: 404 Not Found"
**Solution:**
- Verify the endpoint path in your backend controller
- Check if it's `/Resume/upload` or `/api/Resume/upload`
- Update the endpoint in `src/globals/endpoints.ts` if needed

### 4. SSL/HTTPS Issues
**Symptoms:** "Failed to fetch" or SSL errors
**Solution:**
- Check if your backend uses HTTP or HTTPS
- Update the API URL in `src/globals/endpoints.ts` accordingly
- For development, you might need to use `http://localhost:7040` instead

### 5. File Upload Issues
**Symptoms:** "Upload failed: 400 Bad Request"
**Solution:**
- Check file size limits in your backend
- Verify file type validation
- Ensure the backend expects the file parameter name "file"

## Debugging Steps

1. **Check Browser Console:**
   - Open Developer Tools (F12)
   - Look for error messages in the Console tab
   - Check the Network tab for failed requests

2. **Test Backend Directly:**
   - Try accessing `https://localhost:7040/api/Resume/upload` in Postman
   - Test with a simple GET request to see if the backend responds

3. **Verify Backend Configuration:**
   - Check your `launchSettings.json` for the correct port
   - Ensure the backend is configured to accept file uploads
   - Verify the controller route attributes

4. **Check File Upload:**
   - Ensure the file is a valid PDF or DOCX
   - Check file size (should be reasonable, e.g., < 10MB)
   - Verify the file isn't corrupted

## Quick Test

Try this in your browser console to test the API connection:
```javascript
fetch('https://localhost:7040/api/health')
  .then(response => console.log('Status:', response.status))
  .catch(error => console.error('Error:', error));
```

## Common Backend Issues

1. **Missing Controller Route:**
```csharp
[ApiController]
[Route("api/[controller]")]
public class ResumeController : ControllerBase
{
    [HttpPost("upload")]
    public async Task<IActionResult> Upload(IFormFile file)
    {
        // Your upload logic
    }
}
```

2. **Missing File Upload Configuration:**
```csharp
// In Program.cs
builder.Services.Configure<FormOptions>(options =>
{
    options.MultipartBodyLengthLimit = 10 * 1024 * 1024; // 10MB
});
```

3. **Missing CORS:**
```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});
```

## Still Having Issues?

1. Check the browser console for detailed error messages
2. Verify your backend is running and accessible
3. Test the endpoint directly with Postman or similar tool
4. Check if there are any firewall or antivirus blocking the connection
5. Ensure the ports are not being used by other applications

