-- Users Table
BEGIN
  EXECUTE IMMEDIATE 'CREATE TABLE Users (
    id NUMBER PRIMARY KEY,
    name VARCHAR2(100) NOT NULL,
    email VARCHAR2(100) UNIQUE NOT NULL,
    password_hash VARCHAR2(255) NOT NULL,
    role VARCHAR2(20) CHECK (role IN (''Customer'', ''Agent'', ''Admin'')),
    details VARCHAR2(4000),
    is_verified NUMBER DEFAULT 0,
    verification_token VARCHAR2(255),
    reset_token VARCHAR2(255),
    reset_token_expiry TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -955 THEN RAISE; END IF;
END;
/

-- Users Sequence
BEGIN
  EXECUTE IMMEDIATE 'CREATE SEQUENCE users_seq START WITH 1 INCREMENT BY 1';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -955 THEN RAISE; END IF;
END;
/

-- Users Trigger
CREATE OR REPLACE TRIGGER users_bir
BEFORE INSERT ON Users
FOR EACH ROW
WHEN (new.id IS NULL)
BEGIN
  SELECT users_seq.NEXTVAL INTO :new.id FROM dual;
END;
/

-- Appointments Table
BEGIN
  EXECUTE IMMEDIATE 'CREATE TABLE Appointments (
    id NUMBER PRIMARY KEY,
    customer_id NUMBER NOT NULL,
    agent_id NUMBER NOT NULL,
    appointment_date TIMESTAMP NOT NULL,
    status VARCHAR2(20) DEFAULT ''Pending'',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_customer FOREIGN KEY (customer_id) REFERENCES Users(id),
    CONSTRAINT fk_agent FOREIGN KEY (agent_id) REFERENCES Users(id)
  )';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -955 THEN RAISE; END IF;
END;
/

-- Appointments Sequence
BEGIN
  EXECUTE IMMEDIATE 'CREATE SEQUENCE appointments_seq START WITH 1 INCREMENT BY 1';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -955 THEN RAISE; END IF;
END;
/

-- Appointments Trigger
CREATE OR REPLACE TRIGGER appointments_bir
BEFORE INSERT ON Appointments
FOR EACH ROW
WHEN (new.id IS NULL)
BEGIN
  SELECT appointments_seq.NEXTVAL INTO :new.id FROM dual;
END;
/

-- Availability Table
BEGIN
  EXECUTE IMMEDIATE 'CREATE TABLE Availability (
    id NUMBER PRIMARY KEY,
    agent_id NUMBER NOT NULL,
    day_of_week VARCHAR2(15) NOT NULL,
    start_time VARCHAR2(5) NOT NULL,
    end_time VARCHAR2(5) NOT NULL,
    CONSTRAINT fk_agent_avail FOREIGN KEY (agent_id) REFERENCES Users(id)
  )';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -955 THEN RAISE; END IF;
END;
/

-- Availability Sequence
BEGIN
  EXECUTE IMMEDIATE 'CREATE SEQUENCE availability_seq START WITH 1 INCREMENT BY 1';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -955 THEN RAISE; END IF;
END;
/

-- Availability Trigger
CREATE OR REPLACE TRIGGER availability_bir
BEFORE INSERT ON Availability
FOR EACH ROW
WHEN (new.id IS NULL)
BEGIN
  SELECT availability_seq.NEXTVAL INTO :new.id FROM dual;
END;
/
