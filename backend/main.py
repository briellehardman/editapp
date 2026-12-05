from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import os

app = FastAPI(
    title="EditApp API",
    description="AI-powered video editing backend",
    version="0.1.0"
)

# Enable CORS for frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    """API health check"""
    return {
        "status": "ok",
        "version": "0.1.0",
        "message": "EditApp API is running"
    }


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}


# Placeholder routes for Phase 2
@app.post("/projects")
async def create_project(data: dict):
    """Create a new project (placeholder)"""
    return {"message": "Project creation will be implemented in Phase 2"}


@app.get("/projects/{project_id}")
async def get_project(project_id: str):
    """Get project details (placeholder)"""
    return {"message": f"Project {project_id} retrieval will be implemented in Phase 2"}


@app.post("/projects/{project_id}/upload")
async def upload_video(project_id: str):
    """Upload video file (placeholder)"""
    return {"message": "Video upload will be implemented in Phase 2"}


@app.post("/projects/{project_id}/edit")
async def start_editing(project_id: str):
    """Start AI editing process (placeholder)"""
    return {"message": "AI editing will be implemented in Phase 2"}


@app.post("/projects/{project_id}/export")
async def export_video(project_id: str):
    """Export edited video (placeholder)"""
    return {"message": "Video export will be implemented in Phase 2"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
