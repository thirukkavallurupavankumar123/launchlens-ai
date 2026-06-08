from pydantic import BaseModel, Field
from typing import List


class Competitor(BaseModel):

    name: str = Field(
        description="Competitor name"
    )
    
    competitor_type: str = Field(
        description="Direct or Indirect competitor"
    )

    description: str = Field(
        description="Short business description"
    )

    target_market: str = Field(
        description="Primary customer segment"
    )

    strength: str = Field(
        description="Main competitive advantage"
    )

    weakness: str = Field(
        description="Main weakness"
    )

    differentiation_opportunity: str = Field(
        description="Opportunity for our startup to differentiate"
    )


class CompetitorOutput(BaseModel):

    competitors: List[Competitor] = Field(
        description="Top 5 competitors"
    )