from fastapi import FastAPI
from pydantic import BaseModel
import uvicorn

app = FastAPI(title="Smart Village AI Service")

# Request Model: This defines the structure of data sent from Node.js
class AnalysisRequest(BaseModel):
    text: str

# 1. Home Route: Prevents {"detail":"Not Found"} when visiting [http://127.0.0.1:8000/](http://127.0.0.1:8000/)
@app.get("/")
async def root():
    return {
        "status": "Online",
        "message": "Smart Village AI Service is running.",
        "endpoints": {
            "docs": "/docs",
            "analyze": "/analyze-issue"
        }
    }

# 2. Analysis Route: The bridge for your Express backend
@app.post("/analyze-issue")
async def analyze_issue(request: AnalysisRequest):
    content = request.text.lower()
    
    # Default values
    suggestion = {
        "category": "General",
        "priority": "Low",
        "sentiment": "Neutral"
    }
    
    # Logic for categorization and priority assignment
    # This acts as the 'Smart' logic before you implement a heavy ML model
    if any(word in content for word in ["water", "leak", "pipe", "drain"]):
        suggestion.update({"category": "Water", "priority": "Medium"})
        
    elif any(word in content for word in ["electricity", "power", "shock", "wire", "dark", "light"]):
        suggestion.update({"category": "Electricity", "priority": "High"})
        
    elif any(word in content for word in ["hospital", "sick", "emergency", "doctor", "health"]):
        suggestion.update({"category": "Health", "priority": "High"})
        
    elif any(word in content for word in ["road", "pothole", "street", "garbage"]):
        suggestion.update({"category": "Infrastructure", "priority": "Low"})

    # Sentiment check (basic example)
    if any(word in content for word in ["urgent", "danger", "immediately", "worst"]):
        suggestion["priority"] = "High"
        suggestion["sentiment"] = "Urgent/Negative"

    return suggestion

# Run the server
if __name__ == "__main__":
    # We use host 127.0.0.1 for local development to avoid browser blocking
    uvicorn.run(app, host="127.0.0.1", port=8000)