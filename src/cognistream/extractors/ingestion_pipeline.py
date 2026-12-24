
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

def load_to_clickhouse(rows):

    if not rows:
        print("No events available for insertion.")
        return

    client = None

    try:
        client = get_clickhouse_client()

        client.insert(
            "raw_developer_events",
            rows,
            column_names=[
                "source",
                "event_id",
                "developer_id",
                "event_type",
                "event_time",
                "payload"
            ]
        )

        print(f"\nSuccessfully loaded {len(rows)} events into ClickHouse.")

    except Exception as error:
        print(f"ClickHouse insertion failed: {error}")
        raise

    finally:
        if client is not None:
            client.close()


def run_ingestion():

    try:
        rows = prepare_events()

        load_to_clickhouse(rows)

        print("\n" + "=" * 50)
        print("COGNISTREAM INGESTION COMPLETED")
        print(f"Total events processed: {len(rows)}")
        print("=" * 50)

    except Exception as error:
        print(f"\nINGESTION FAILED: {error}")
        raise


if __name__ == "__main__":
    run_ingestion()
