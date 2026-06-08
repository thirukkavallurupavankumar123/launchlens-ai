from tavily import TavilyClient

from config.settings import TAVILY_API_KEY


client = TavilyClient(
    api_key=TAVILY_API_KEY
)


def search(
    query: str,
    max_results: int = 5
):

    response = client.search(
        query=query,
        max_results=max_results
    )

    results = []

    for item in response["results"]:
        results.append({
            "title": item["title"],
            "content": item["content"][:350],  # cap content — full text wastes tokens
            "url": item["url"]
        })

    return results