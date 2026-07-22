import os
import shutil
import uuid
from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from manim_scene import ExplanationScene

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

OUTPUT_DIR = Path(__file__).parent / "media"


class RenderRequest(BaseModel):
    topic: str
    steps: list[dict]
    finalAnswer: str


@app.post("/render")
def render(req: RenderRequest):
    scene_id = str(uuid.uuid4())
    scene = ExplanationScene(req.steps, req.finalAnswer)
    scene.render()

    video_path = OUTPUT_DIR / "videos" / "1080p60" / "ExplanationScene.mp4"
    dest = OUTPUT_DIR / f"{scene_id}.mp4"
    shutil.move(str(video_path), str(dest))
    return {"videoUrl": f"/videos/{scene_id}.mp4"}


@app.get("/videos/{filename}")
def serve_video(filename: str):
    return FileResponse(OUTPUT_DIR / filename)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
