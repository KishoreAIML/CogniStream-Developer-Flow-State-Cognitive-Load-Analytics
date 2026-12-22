import os
from pathlib import Path
from dotenv import load_dotenv

PROJECT_ROOT = Path(__file__).resolve().parents[2]
load_dotenv(PROJECT_ROOT / ".env")

CLICKHOUSE_CONFIG = {
    "host": os.getenv(
        "CLICKHOUSE_HOST"
    ),
    "port": int(os.getenv("CLICKHOUSE_PORT")),
    "username": os.getenv("CLICKHOUSE_USER", "default"),
    "password": os.getenv("CLICKHOUSE_PASSWORD"),
    "database": os.getenv("CLICKHOUSE_DATABASE"),
    "secure": True,
    "connect_timeout": 30
}

