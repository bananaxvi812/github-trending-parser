from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.trending import router as parser_route

app = FastAPI(title="GitHub Trending Parser API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(parser_route)

@app.get("/")
def root():
    return {"hello": "world"}
