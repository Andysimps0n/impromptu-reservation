-- Show length in minutes, shown on the home page. Existing events get the default.
alter table events
  add column running_minutes integer not null default 90
    check (running_minutes between 1 and 600);
