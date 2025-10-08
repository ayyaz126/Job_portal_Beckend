CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(10) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
SELECT
  DATE_TRUNC('month', created_at) AS month_key,
  TO_CHAR(DATE_TRUNC('month', created_at), 'FMMonth YYYY') AS month_name,
  COUNT(*) AS count
FROM users
GROUP BY month_key, month_name
ORDER BY month_key ASC;

 

CREATE TABLE jobs (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  location VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
ALTER TABLE jobs
ADD COLUMN status VARCHAR(50) DEFAULT 'open'; 
ADD COLUMN is_approved BOOLEAN DEFAULT FALSE; 

SELECT * FROM jobs WHERE user_id = 3;
INSERT INTO jobs (user_id, title, description, location, created_at, company, is_approved, status)
VALUES
(3, 'Test Full Stack Developer', 'Looking for a full stack developer', 'Islamabad', NOW(), 'TechCorp', false, 'open'),
(3, 'Test Backend Developer', 'Looking for backend developer', 'Lahore', NOW(), 'TechCorp', true, 'closed');



CREATE TABLE applications (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  job_id INT REFERENCES jobs(id) ON DELETE CASCADE,
  resume TEXT NOT NULL,
  cover_letter TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
); 


CREATE TABLE password_resets (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  reset_token TEXT NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- CREATE TABLE password_resets (
--   id SERIAL PRIMARY KEY,
--   user_id INT REFERENCES users(id) ON DELETE CASCADE,
--   reset_token TEXT NOT NULL,
--   expires_at TIMESTAMP NOT NULL,
--   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
-- );


-- SELECT * FROM password_resets 

-- ALTER TABLE password_resets 
-- ADD COLUMN otp_code TEXT;

-- ALTER TABLE password_resets DROP COLUMN reset_token;
