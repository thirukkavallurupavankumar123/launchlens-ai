from langchain_groq import ChatGroq

from config.settings import (
    GROQ_API_KEY,
    MODEL_NAME
)

_llm = None
_fast_llm = None

# llama-3.1-8b-instant: 500k tokens/day (vs 100k for 70b)
# Use for content-writing calls where reasoning depth doesn't matter
_FAST_MODEL = "llama-3.1-8b-instant"


def get_llm():
    """Singleton 70b model for analysis/planning calls."""
    global _llm
    if _llm is None:
        _llm = ChatGroq(
            api_key=GROQ_API_KEY,
            model=MODEL_NAME,
            temperature=0.2
        )
    return _llm


def get_fast_llm():
    """Singleton 8b model for content-expansion calls (500k tokens/day quota)."""
    global _fast_llm
    if _fast_llm is None:
        _fast_llm = ChatGroq(
            api_key=GROQ_API_KEY,
            model=_FAST_MODEL,
            temperature=0.3
        )
    return _fast_llm