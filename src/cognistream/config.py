import os

CLICKHOUSE_CONFIG = {
    "host": os.getenv("CLICKHOUSE_HOST", "qk2kf7v25v.ap-south-1.aws.clickhouse.cloud"),
    "port": int(os.getenv("CLICKHOUSE_PORT", "8123")),
    "username": os.getenv("CLICKHOUSE_USER", "default"),
    "password": os.getenv("CLICKHOUSE_PASSWORD", "Infotact@123"),
    "database": "cognistream"
}
