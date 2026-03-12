# Error Handling Standards

## Error Handling Strategy

### Exception Types
- Use built-in Python exceptions when appropriate
- Use `requests.exceptions.RequestException` for HTTP errors
- Return error dictionaries for API responses

### Error Response Format
```python
# Success
return jsonify({"status": "success", "data": result}), 200

# Error
return jsonify({"error": "Error message"}), status_code
```

## Error Categories

### Client Errors (4xx)
- **400**: Bad Request - Missing/invalid parameters
- **401**: Unauthorized - Missing/invalid auth
- **404**: Not Found - Resource not found

### Server Errors (5xx)
- **500**: Internal Server Error - Unexpected errors
- **501**: External Service Error - Zoom API failures
- **502**: External API Error - Zoom API errors
- **503**: Service Unavailable - Temporary unavailability
- **504**: Bot Operation Failed - Bot join failures

## Error Handling Patterns

### API Endpoint Pattern
```python
@app.route("/endpoint", methods=["POST"])
def endpoint():
    try:
        # Validate input
        if not required_param:
            return jsonify({"error": "Missing parameter"}), 400
        
        # Process request
        result = process()
        return jsonify({"status": "success", "data": result}), 200
        
    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        app.logger.exception(f"Error: {e}")
        return jsonify({"error": str(e)}), 500
```

### Service Method Pattern
```python
def service_method(self):
    try:
        # Operation
        result = operation()
        return result
    except SpecificException as e:
        logger.error(f"Specific error: {e}")
        return {"error": str(e)}
    except Exception as e:
        logger.exception(f"Unexpected error: {e}")
        return {"error": str(e)}
```

### External API Pattern
```python
try:
    resp = requests.get(url, headers=headers)
    resp.raise_for_status()
    return resp.json()
except requests.exceptions.RequestException as e:
    logger.error(f"API error: {e}")
    return {"error": str(e)}
```

## Error Logging

### Log Levels
- **ERROR**: System errors, exceptions
- **WARN**: Non-critical issues, deprecations
- **INFO**: Important events, state changes
- **DEBUG**: Detailed debugging information

### Logging Pattern
```python
# Error with context
app.logger.error(f"Failed to process: {error}, context: {context}")

# Exception with traceback
app.logger.exception(f"Error in operation: {str(e)}")

# Info for important events
app.logger.info(f"Processing meeting: {meeting_id}")
```

## Error Messages

### Client Messages
- Clear and actionable
- No internal details
- Generic but helpful

### Server Logs
- Detailed with context
- Include stack traces
- Include relevant variables (sanitized)

## Best Practices

### Do
- Always log errors before returning
- Use appropriate HTTP status codes
- Provide actionable error messages
- Handle exceptions at appropriate levels
- Log with context

### Don't
- Expose stack traces to clients
- Log sensitive data (tokens, passwords)
- Swallow exceptions silently
- Return generic "Error occurred" messages
- Skip error handling

