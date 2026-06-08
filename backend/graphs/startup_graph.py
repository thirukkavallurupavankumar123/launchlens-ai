from langgraph.graph import (
    StateGraph,
    START,
    END
)
from workers.generic_worker import generic_worker

from schemas.startup_state import StartupState

from agents.planner_agent import planner_agent

from workers.market_agent import market_worker

from workers.competitor_agent import competitor_worker

from workers.gtm_agent import gtm_worker

from agents.report_agent import report_agent


def build_graph():

    builder = StateGraph(
        StartupState
    )

    # Nodes

    builder.add_node(
        "planner",
        planner_agent
    )

    builder.add_node(
        "market",
        market_worker
    )
    builder.add_node(
    "generic_workers",
    generic_worker
    )

    builder.add_node(
        "competitor",
        competitor_worker
    )

    builder.add_node(
        "gtm",
        gtm_worker
    )

    builder.add_node(
        "report",
        report_agent
    )

    # Workflow

    builder.add_edge(
        START,
        "planner"
    )

    builder.add_edge(
        "planner",
        "market"
    )

    builder.add_edge(
        "market",
        "competitor"
    )

    builder.add_edge(
        "competitor",
        "gtm"
    )

    builder.add_edge(
    "gtm",
    "generic_workers"
    )

    builder.add_edge(
    "generic_workers",
    "report"
    )

    builder.add_edge(
        "report",
        END
    )

    return builder.compile()


graph = build_graph()