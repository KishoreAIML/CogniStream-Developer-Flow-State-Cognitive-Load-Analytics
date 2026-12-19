from cognistream.mock_apis.ide_api import get_ide_data

def extract_ide_events():
    events = get_ide_data()
    print(f"IDE: Extracted {len(events)} events")
    return events

