from cognistream.mock_apis.slack_api import get_slack_data

def extract_slack_events():
    events = get_slack_data()
    print(f"Slack: Extracted {len(events)} events")
    return events




