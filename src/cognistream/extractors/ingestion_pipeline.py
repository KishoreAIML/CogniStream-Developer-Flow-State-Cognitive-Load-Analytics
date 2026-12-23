
import json

from cognistream.database import get_clickhouse_client

from cognistream.extractors.github_extractor import (
    extract_github_events
)

from cognistream.extractors.slack_extractor import (
    extract_slack_events
)

from cognistream.extractors.ide_extractor import (
    extract_ide_events
)


def prepare_events():

    print("\nStarting CogniStream API ingestion...")
    print("=" * 50)

    sources = {
        "github": extract_github_events,
        "slack": extract_slack_events,
        "ide": extract_ide_events
    }

    rows = []

    for source, extractor in sources.items():

        try:
            events = extractor()

            for event in events:

                rows.append([
                    source,
                    event["event_id"],
                    event["developer_id"],
                    event["event_type"],
                    event["event_time"],
                    json.dumps(event, default=str)
                ])

            print(
                f"{source.upper()}: "
                f"{len(events)} events extracted"
            )

        except Exception as error:
            print(f"{source.upper()} extraction failed: {error}")
            raise

    return rows


