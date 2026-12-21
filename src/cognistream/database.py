import clickhouse_connect
from cognistream.config import CLICKHOUSE_CONFIG

def get_clickhouse_client():

    client = clickhouse_connect.get_client(
        **CLICKHOUSE_CONFIG
    )

    return client

if __name__ == "__main__":

    client = get_clickhouse_client()

    result = client.query("SELECT version()")

    print("ClickHouse connected successfully!")
    print("Version:", result.result_rows[0][0])

    client.close()
