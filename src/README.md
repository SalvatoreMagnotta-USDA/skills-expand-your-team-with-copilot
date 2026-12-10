# Mergington High School Activities

A super simple website application that allows students to view and sign up for extracurricular activities.

## Features

- View all available extracurricular activities
- Filter activities by difficulty, category, day, time, or search
- Sign up for activities

## Difficulty tracks

Use **Beginner**, **Intermediate**, or **Advanced** in the left sidebar to
see activities at that level. **All** is selected initially and shows only
activities with no specified difficulty, which are open to all levels.
These activities have no difficulty label on their cards.

To specify an activity's level, add an optional `difficulty` field with exactly
`"Beginner"`, `"Intermediate"`, or `"Advanced"` to its entry in
`backend/database.py` under `initial_activities`. Omit the field for activities
open to all levels. Difficulty labels appear only on activities with a level.

Initial activities are added only when the MongoDB activities collection is empty.
For an existing database, update the activity's `difficulty` field in MongoDB;
changing the initial definitions does not change existing records. Existing
activities without this field continue to work as activities open to all levels.

## Development Guide

For detailed setup and development instructions, please refer to our [Development Guide](../docs/how-to-develop.md).
