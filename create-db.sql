CREATE DATABASE test;
\c test;
CREATE EXTENSION IF NOT EXISTS "pg_trgm";


CREATE TABLE person(
    id INTEGER PRIMARY KEY,
    firstname VARCHAR(255),
    lastname VARCHAR(255)
);

INSERT INTO person (id, firstname, lastname) VALUES (1, 'John', 'Doe');
INSERT INTO person (id, firstname, lastname) VALUES (2, 'Jane', 'Doe');
INSERT INTO person (id, firstname, lastname) VALUES (3, 'Bob', 'Smith');
INSERT INTO person (id, firstname, lastname) VALUES (4, 'Alice', 'Johnson');
INSERT INTO person (id, firstname, lastname) VALUES (5, 'Tom', 'Williams');
INSERT INTO person (id, firstname, lastname) VALUES (6, 'Sara', 'Brown');
INSERT INTO person (id, firstname, lastname) VALUES (7, 'Mike', 'Jones');
INSERT INTO person (id, firstname, lastname) VALUES (8, 'Emily', 'Davis');
INSERT INTO person (id, firstname, lastname) VALUES (9, 'David', 'Miller');
INSERT INTO person (id, firstname, lastname) VALUES (10, 'Karen', 'Wilson');
INSERT INTO person (id, firstname, lastname) VALUES (11, 'Jane', 'Taylor');
INSERT INTO person (id, firstname, lastname) VALUES (12, 'John', 'Anderson');
