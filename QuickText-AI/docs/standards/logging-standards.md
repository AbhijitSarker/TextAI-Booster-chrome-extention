# Logging Standards

## Log Levels

### ERROR
- System errors and exceptions
- Critical failures
- External service failures
- Use: `app.logger.error()` or `logger.error()`

### WARN
- Non-critical issues
- Deprecated feature usage
- Potential problems
- Use: `app.logger.warning()` or `logger.warning()`

### INFO
- Important business events
- State changes
- Key operations
- Use: `app.logger.info()` or `logger.info()`

### DEBUG
- Detailed debugging information
- Not commonly used
- Use: `app.logger.debug()` or `logger.debug()`

## Log Format

### Standard Format
```python
app.logger.info(f"Processing 'meeting.started' event for account_id: {payload.get('account_id')}")
logger.error(f"Failed to upload summary to S3: {summary_key}")
app.logger.exception(f"Error processing transcript: {str(e)}")
```

### Format String
- Use f-strings for formatting
- Include relevant context
- Be descriptive but concise

## What to Log

### Always Log
- API endpoint calls (with key parameters)
- External service calls (Zoom API, OpenAI, S3)
- State changes (meeting joined, recording started)
- Errors and exceptions
- Security events (auth failures, token refresh)

### Sometimes Log
- Business logic decisions
- Performance metrics
- User actions (if needed)

### Never Log
- Sensitive data (tokens, passwords, API keys)
- Full request/response bodies (may contain sensitive data)
- Personal information (unless necessary)
- Stack traces to clients (log server-side only)

## Logging Configuration

### Flask Logger
```python
app.logger.setLevel(logging.INFO)
handler = logging.StreamHandler(sys.stdout)
formatter = logging.Formatter('%(asctime)s - %(name)s - %(levelname)s - %(message)s')
handler.setFormatter(formatter)
app.logger.addHandler(handler)
```

### Standard Logger
```python
import logging
logger = logging.getLogger(__name__)
logger.setLevel(logging.INFO)
```

## Logging Patterns

### API Endpoint Logging
```python
@app.route("/endpoint", methods=["POST"])
def endpoint():
    app.logger.info(f"Received request to /endpoint")
    try:
        # Process
        app.logger.info(f"Request processed successfully")
        return jsonify({"status": "success"}), 200
    except Exception as e:
        app.logger.exception(f"Error processing request: {e}")
        return jsonify({"error": str(e)}), 500
```

### Service Method Logging
```python
def service_method(self):
    logger.info(f"Starting service operation")
    try:
        result = operation()
        logger.info(f"Service operation completed successfully")
        return result
    except Exception as e:
        logger.error(f"Service operation failed: {e}")
        raise
```

### External API Logging
```python
app.logger.info(f"Calling Zoom API: {url}")
try:
    resp = requests.get(url, headers=headers)
    app.logger.info(f"Zoom API call successful")
    return resp.json()
except requests.exceptions.RequestException as e:
    app.logger.error(f"Zoom API call failed: {e}")
    return {"error": str(e)}
```

## Best Practices

### Do
- Log important events
- Include relevant context
- Use appropriate log levels
- Log errors with full context
- Use structured logging when possible

### Don't
- Log sensitive information
- Over-log (too verbose)
- Under-log (missing important events)
- Log in tight loops
- Log without context

## Log Output

### Development
- Logs to stdout/stderr
- Formatted for readability
- Include timestamps

### Production (Future)
- Structured logging (JSON)
- Centralized log aggregation
- Log retention policies
- Log rotation

