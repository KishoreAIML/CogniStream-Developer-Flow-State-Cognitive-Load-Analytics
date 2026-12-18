from datetime import datetime, timedelta, timezone

def get_ide_data():
    now = datetime.now(timezone.utc)
    return [
        {
            "event_id": "IDE001",
            "developer_id": "DEV001",
            "event_type": "coding",
            "application": "VS Code",
            "project": "CogniStream",
            "file_name": "github_extractor.py",
            "language": "Python",
            "event_time": now - timedelta(minutes=10),
            "duration_minutes": 45,
            "is_idle": False
        },
        {
            "event_id": "IDE002",
            "developer_id": "DEV001",
            "event_type": "idle",
            "application": "VS Code",
            "project": "CogniStream",
            "file_name": "github_extractor.py",
            "language": "Python",
            "event_time": now - timedelta(minutes=55),
            "duration_minutes": 10,
            "is_idle": True
        },
        {
            "event_id": "IDE003",
            "developer_id": "DEV002",
            "event_type": "coding",
            "application": "VS Code",
            "project": "CogniStream",
            "file_name": "slack_api.py",
            "language": "Python",
            "event_time": now - timedelta(hours=1),
            "duration_minutes": 60,
            "is_idle": False
        },
        {
            "event_id": "IDE004",
            "developer_id": "DEV003",
            "event_type": "coding",
            "application": "VS Code",
            "project": "CogniStream",
            "file_name": "dashboard.py",
            "language": "Python",
            "event_time": now - timedelta(hours=2),
            "duration_minutes": 75,
            "is_idle": False
        },
        {
            "event_id": "IDE005",
            "developer_id": "DEV004",
            "event_type": "idle",
            "application": "VS Code",
            "project": "CogniStream",
            "file_name": "ide_extractor.py",
            "language": "Python",
            "event_time": now - timedelta(hours=3),
            "duration_minutes": 20,
            "is_idle": True
        },
        {
            "event_id": "IDE006",
            "developer_id": "DEV001",
            "event_type": "application_switch",
            "application": "Chrome",
            "project": "CogniStream",
            "file_name": None,
            "language": None,
            "event_time": now - timedelta(hours=4),
            "duration_minutes": 5,
            "is_idle": False
        },
        {
            "event_id": "IDE007",
            "developer_id": "DEV002",
            "event_type": "coding",
            "application": "VS Code",
            "project": "CogniStream",
            "file_name": "ingestion_pipeline.py",
            "language": "Python",
            "event_time": now - timedelta(hours=5),
            "duration_minutes": 90,
            "is_idle": False
        },
        {
            "event_id": "IDE008",
            "developer_id": "DEV003",
            "event_type": "file_switch",
            "application": "VS Code",
            "project": "CogniStream",
            "file_name": "config.py",
            "language": "Python",
            "event_time": now - timedelta(hours=6),
            "duration_minutes": 3,
            "is_idle": False
        },
        {
            "event_id": "IDE009",
            "developer_id": "DEV004",
            "event_type": "coding",
            "application": "VS Code",
            "project": "CogniStream",
            "file_name": "ide_extractor.py",
            "language": "Python",
            "event_time": now - timedelta(hours=7),
            "duration_minutes": 55,
            "is_idle": False
        },
        {
            "event_id": "IDE010",
            "developer_id": "DEV001",
            "event_type": "coding",
            "application": "VS Code",
            "project": "CogniStream",
            "file_name": "ingestion_pipeline.py",
            "language": "Python",
            "event_time": now - timedelta(hours=8),
            "duration_minutes": 40,
            "is_idle": False
        }
    ]
