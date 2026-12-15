-- APPROVA TRADE: all accounts use the FREE plan.
-- Safe to run repeatedly when the backend starts.
UPDATE users
SET plan_code = 'FREE'
WHERE plan_code IS DISTINCT FROM 'FREE';

ALTER TABLE users
DROP CONSTRAINT IF EXISTS users_plan_code_check;

ALTER TABLE users
ADD CONSTRAINT users_plan_code_check
CHECK (plan_code = 'FREE');
