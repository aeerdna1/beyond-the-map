-- Travel package chosen on the Packages page, e.g. 'europe-short.full'.
-- Optional: requests sent without a package (and all older requests) keep NULL.
ALTER TABLE trip_inquiry ADD COLUMN travel_package VARCHAR(40);
