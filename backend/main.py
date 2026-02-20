from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="LinguaVoice API")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with specific domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Message(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[Message]
    target_language: str
    scenario: str

@app.get("/")
async def root():
    return {"message": "LinguaVoice API is running"}

@app.post("/chat")
async def chat_interaction(request: ChatRequest):
    # Placeholder for LLM integration (OpenAI, Anthropic, etc.)
    # For now, it mirrors the simulated logic in the frontend
    last_msg = request.messages[-1].content if request.messages else ""
    return {
        "response": f"Backend received: {last_msg}. LLM Integration pending...",
        "role": "assistant"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
