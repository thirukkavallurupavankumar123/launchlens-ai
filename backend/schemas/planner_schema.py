from pydantic import BaseModel
from typing import List


class PlannerOutput(BaseModel):
    startup_type: str

    additional_tasks: List[str]