CREATE DATABASE IF NOT EXISTS cognistream;
USE cognistream;

SHOW DATABASES;


CREATE TABLE IF NOT EXISTS cognistream.raw_developer_events
(
    source String,
    event_id String,
    developer_id String,
    event_type String,
    event_time DateTime64(3, 'UTC'),
    payload String
)
ENGINE = MergeTree()
PARTITION BY toYYYYMM(event_time)
ORDER BY (
    source,
    developer_id,
    event_time,
    event_id
);

SHOW TABLES FROM cognistream;

DESCRIBE TABLE cognistream.raw_developer_events;