from dotenv import load_dotenv
import os

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
MODEL_NAME = os.getenv("MODEL_NAME")
TAVILY_API_KEY = os.getenv("TAVILY_API_KEY")

MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "startup_intelligence")

JWT_SECRET = os.getenv("JWT_SECRET", "change-this-secret-in-production-min-32-chars")
JWT_ALGORITHM = "HS256"
JWT_EXPIRY_HOURS = int(os.getenv("JWT_EXPIRY_HOURS", "24"))

if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY is missing in .env file")
if not MODEL_NAME:
    raise ValueError("MODEL_NAME is missing in .env file")
if not TAVILY_API_KEY:
    raise ValueError("TAVILY_API_KEY is missing in .env file")
