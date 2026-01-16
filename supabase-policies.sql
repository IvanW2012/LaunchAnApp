-- Row Level Security Policies for LaunchAnApp table
-- Run this SQL in your Supabase SQL Editor: https://supabase.com/dashboard/project/mlqlumapqzpgxxlwrest/sql

-- Enable Row Level Security on the table (if not already enabled)
ALTER TABLE "LaunchAnApp" ENABLE ROW LEVEL SECURITY;

-- Policy: Allow public read access (SELECT)
-- This allows anyone to read all rows from the table
CREATE POLICY "Allow public read access"
ON "LaunchAnApp"
FOR SELECT
USING (true);

-- Policy: Allow public insert access (INSERT)
-- This allows anyone to insert new rows into the table
CREATE POLICY "Allow public insert access"
ON "LaunchAnApp"
FOR INSERT
WITH CHECK (true);

-- Policy: Allow public update access (UPDATE) - Optional
-- Uncomment if you want to allow updates
-- CREATE POLICY "Allow public update access"
-- ON "LaunchAnApp"
-- FOR UPDATE
-- USING (true)
-- WITH CHECK (true);

-- Policy: Allow public delete access (DELETE) - Optional
-- Uncomment if you want to allow deletes
-- CREATE POLICY "Allow public delete access"
-- ON "LaunchAnApp"
-- FOR DELETE
-- USING (true);
