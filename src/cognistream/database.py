import clickhouse_connect
from cognistream.config import CLICKHOUSE_CONFIG

def get_clickhouse_client():
    client = clickhouse_connect.get_client(
        **CLICKHOUSE_CONFIG
    )

    return client

def test_connection():

    client = None

    try:
        client = get_clickhouse_client()

        result = client.query(
            "SELECT version(), currentDatabase()"
        )

        print("ClickHouse Cloud connected successfully!")
        print("Database:", result.result_rows[0][1])

    except Exception as error:
        print("Connection failed:", error)

    finally:
        if client:
            client.close()

if __name__ == "__main__":
    test_connection()

