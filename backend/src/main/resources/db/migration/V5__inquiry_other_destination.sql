-- Free-text destination typed by the visitor after choosing "Other" in the "Plan my trip" form.
-- The destinations column then also contains the value 'other'. Older requests have no such text.
ALTER TABLE trip_inquiry ADD COLUMN other_destination VARCHAR(120);
