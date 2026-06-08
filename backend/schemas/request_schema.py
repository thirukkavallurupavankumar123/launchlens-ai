from pydantic import BaseModel
from typing import List, Optional


class StartupRequest(BaseModel):
    idea: str
    industry: str
    target_market: str
    budget: str
    approved_tasks: Optional[List[str]] = None
