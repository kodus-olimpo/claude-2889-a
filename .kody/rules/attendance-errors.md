# Attendance services use the shared error contract


Attendance services must throw the errors defined in @src/common/errors.ts (for example AttendanceNotFoundError) instead of generic Error objects, so controllers can map them to HTTP codes.
