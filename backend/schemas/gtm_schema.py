from pydantic import BaseModel, Field
from typing import List


class GTMOutput(BaseModel):

    channels: List[str] = Field(
        description="Top 5 go to market channels"
    )

    launch_strategy: str = Field(
        description="Startup launch strategy"
    )

    acquisition_strategy: str = Field(
        description="Customer acquisition strategy"
    )

    partnership_opportunities: List[str] = Field(
        description="Potential partnerships"
    )

    pricing_recommendation: str = Field(
        description="Suggested pricing model"
    )