from pydantic import BaseModel, Field


class MarketOutput(BaseModel):

    market_size: str = Field(
        description="Dollar estimate of the total addressable market, e.g. '$2.3B global market'"
    )

    growth_rate: str = Field(
        description="Annual market growth rate with context, e.g. '18% CAGR driven by remote work adoption'"
    )

    opportunity_score: float = Field(
        description="Numeric opportunity score 0.0–10.0 based on market size, growth, and timing"
    )

    target_audience_fit: str = Field(
        description="One of: Weak / Moderate / Strong — with a one-sentence rationale"
    )

    summary: str = Field(
        description="2-3 sentence market summary grounded in the data above"
    )
