from datetime import datetime, timedelta, timezone

def get_slack_data():
    now = datetime.now(timezone.utc)
    return [
        {
            "event_id": "SL001",
            "developer_id": "DEV001",
            "username": "kishore",
            "event_type": "message",
            "channel": "development",
            "event_time": now - timedelta(minutes=10),
            "message_count": 1,
            "is_mention": False,
            "details": "GitHub extraction module completed"
        },
        {
            "event_id": "SL002",
            "developer_id": "DEV001",
            "username": "kishore",
            "event_type": "mention",
            "channel": "team-discussion",
            "event_time": now - timedelta(minutes=20),
            "message_count": 1,
            "is_mention": True,
            "details": "Please review the ingestion pipeline"
        },
        {
            "event_id": "SL003",
            "developer_id": "DEV002",
            "username": "nitish",
            "event_type": "message",
            "channel": "development",
            "event_time": now - timedelta(minutes=30),
            "message_count": 1,
            "is_mention": False,
            "details": "Slack API integration is in progress"
        },
        {
            "event_id": "SL004",
            "developer_id": "DEV003",
            "username": "khushi",
            "event_type": "meeting",
            "channel": "team-meeting",
            "event_time": now - timedelta(hours=1),
            "message_count": 0,
            "is_mention": False,
            "details": "Sprint planning meeting"
        },
        {
            "event_id": "SL005",
            "developer_id": "DEV004",
            "username": "durgesh",
            "event_type": "alert",
            "channel": "alerts",
            "event_time": now - timedelta(hours=2),
            "message_count": 1,
            "is_mention": False,
            "details": "Airflow DAG execution failed"
        },
        {
            "event_id": "SL006",
            "developer_id": "DEV001",
            "username": "kishore",
            "event_type": "notification",
            "channel": "notifications",
            "event_time": now - timedelta(hours=3),
            "message_count": 1,
            "is_mention": True,
            "details": "New pull request review requested"
        },
        {
            "event_id": "SL007",
            "developer_id": "DEV002",
            "username": "nitish",
            "event_type": "message",
            "channel": "development",
            "event_time": now - timedelta(hours=4),
            "message_count": 1,
            "is_mention": False,
            "details": "Extraction script testing completed"
        },
        {
            "event_id": "SL008",
            "developer_id": "DEV003",
            "username": "khushi",
            "event_type": "mention",
            "channel": "team-discussion",
            "event_time": now - timedelta(hours=5),
            "message_count": 1,
            "is_mention": True,
            "details": "Can someone verify the dashboard?"
        },
        {
            "event_id": "SL009",
            "developer_id": "DEV004",
            "username": "durgesh",
            "event_type": "message",
            "channel": "development",
            "event_time": now - timedelta(hours=6),
            "message_count": 1,
            "is_mention": False,
            "details": "IDE activity extraction is ready"
        },
        {
            "event_id": "SL010",
            "developer_id": "DEV001",
            "username": "kishore",
            "event_type": "message",
            "channel": "team-discussion",
            "event_time": now - timedelta(hours=7),
            "message_count": 1,
            "is_mention": False,
            "details": "Let's discuss the productivity metrics"
        }
    ]
