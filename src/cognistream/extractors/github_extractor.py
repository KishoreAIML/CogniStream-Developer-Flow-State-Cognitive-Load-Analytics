from cognistream.mock_apis.github_api import get_github_data

def extract_github_events():
    events = get_github_data()
    print(f"GitHub: Extracted {len(events)} events")
    return events




