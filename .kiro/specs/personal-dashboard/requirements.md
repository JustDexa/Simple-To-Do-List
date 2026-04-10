# Requirements Document

## Introduction

A personal dashboard web app built with HTML, CSS, and Vanilla JavaScript (no framework). The app runs entirely in the browser with no backend — all data is persisted via the Local Storage API. It provides a greeting with the current time and date, a Pomodoro-style focus timer, a to-do list, and a quick links panel. The app is designed to be minimal, fast, and usable as a standalone web page or browser extension.

## Glossary

- **Dashboard**: The single-page web application that hosts all widgets.
- **Widget**: A self-contained UI component on the Dashboard (e.g., Greeting, Timer, To-Do List, Quick Links).
- **Focus_Timer**: The Pomodoro-style countdown timer Widget.
- **Todo_List**: The task management Widget.
- **Quick_Links**: The bookmarks/favorite-links Widget.
- **Task**: A single to-do item managed by the Todo_List.
- **Link**: A user-defined URL and label stored in Quick_Links.
- **Local_Storage**: The browser's `localStorage` API used for client-side data persistence.
- **Session**: A single countdown cycle of the Focus_Timer.
- **Theme**: The visual color scheme of the Dashboard (light or dark).

---

## Requirements

### Requirement 1: Greeting Widget

**User Story:** As a user, I want to see the current time, date, and a contextual greeting, so that I have an at-a-glance overview when I open the dashboard.

#### Acceptance Criteria

1. THE Dashboard SHALL display the current time in HH:MM format, updated every second.
2. THE Dashboard SHALL display the current date in a human-readable format (e.g., "Monday, July 14 2025").
3. WHEN the current hour is between 05:00 and 11:59, THE Dashboard SHALL display the greeting "Good morning".
4. WHEN the current hour is between 12:00 and 17:59, THE Dashboard SHALL display the greeting "Good afternoon".
5. WHEN the current hour is between 18:00 and 20:59, THE Dashboard SHALL display the greeting "Good evening".
6. WHEN the current hour is between 21:00 and 04:59, THE Dashboard SHALL display the greeting "Good night".

---

### Requirement 2: Focus Timer Widget

**User Story:** As a user, I want a countdown timer with start, stop, and reset controls, so that I can manage focused work sessions.

#### Acceptance Criteria

1. THE Focus_Timer SHALL display a default countdown duration of 25 minutes (1500 seconds) on load.
2. WHEN the user activates the start control, THE Focus_Timer SHALL begin counting down one second per real-world second.
3. WHEN the user activates the stop control, THE Focus_Timer SHALL pause the countdown and retain the remaining time.
4. WHEN the user activates the reset control, THE Focus_Timer SHALL stop the countdown and restore the duration to the configured default.
5. WHEN the countdown reaches 00:00, THE Focus_Timer SHALL stop automatically and notify the user via a browser notification or an audible alert.
6. THE Focus_Timer SHALL display the remaining time in MM:SS format at all times.
7. WHILE the Focus_Timer is counting down, THE Dashboard SHALL reflect the active state visually (e.g., a distinct button label or color change).

---

### Requirement 3: To-Do List Widget

**User Story:** As a user, I want to add, edit, complete, and delete tasks, so that I can track what I need to accomplish.

#### Acceptance Criteria

1. WHEN the user submits a non-empty task input, THE Todo_List SHALL add a new Task to the list.
2. IF the user submits an empty task input, THEN THE Todo_List SHALL reject the submission and display an inline validation message.
3. WHEN the user activates the complete control on a Task, THE Todo_List SHALL toggle the Task's completion state and apply a visual distinction (e.g., strikethrough).
4. WHEN the user activates the edit control on a Task, THE Todo_List SHALL allow the user to modify the Task's text inline and save the change on confirmation.
5. WHEN the user activates the delete control on a Task, THE Todo_List SHALL remove the Task from the list permanently.
6. WHEN the Todo_List state changes (add, edit, complete, delete), THE Todo_List SHALL persist the updated Task list to Local_Storage.
7. WHEN the Dashboard loads, THE Todo_List SHALL restore all Tasks from Local_Storage.
8. IF Local_Storage contains no Task data on load, THEN THE Todo_List SHALL display an empty state message (e.g., "No tasks yet. Add one above!").

---

### Requirement 4: Quick Links Widget

**User Story:** As a user, I want to save and open favorite website links from the dashboard, so that I can navigate to frequently visited sites quickly.

#### Acceptance Criteria

1. WHEN the user submits a valid URL and label, THE Quick_Links SHALL add a new Link to the panel.
2. IF the user submits a URL that does not begin with `http://` or `https://`, THEN THE Quick_Links SHALL reject the submission and display an inline validation message.
3. IF the user submits an empty label or empty URL, THEN THE Quick_Links SHALL reject the submission and display an inline validation message.
4. WHEN the user activates a Link, THE Quick_Links SHALL open the associated URL in a new browser tab.
5. WHEN the user activates the delete control on a Link, THE Quick_Links SHALL remove the Link from the panel permanently.
6. WHEN the Quick_Links state changes (add, delete), THE Quick_Links SHALL persist the updated Link list to Local_Storage.
7. WHEN the Dashboard loads, THE Quick_Links SHALL restore all Links from Local_Storage.
8. IF Local_Storage contains no Link data on load, THEN THE Quick_Links SHALL display an empty state message (e.g., "No links saved yet.").

---

### Requirement 5: Data Persistence

**User Story:** As a user, I want my tasks and links to survive page refreshes, so that I don't lose my data between sessions.

#### Acceptance Criteria

1. THE Dashboard SHALL use the browser Local_Storage API as the sole persistence mechanism.
2. THE Dashboard SHALL serialize Task and Link collections to JSON before writing to Local_Storage.
3. THE Dashboard SHALL deserialize JSON from Local_Storage into Task and Link collections on load.
4. FOR ALL valid Task and Link collections, serializing then deserializing SHALL produce a collection equivalent to the original (round-trip property).
5. IF Local_Storage is unavailable or throws an error on read, THEN THE Dashboard SHALL display a warning message and operate with an empty in-memory state.
6. IF Local_Storage is unavailable or throws an error on write, THEN THE Dashboard SHALL display a warning message and retain the current in-memory state.

---

### Requirement 6: Light / Dark Mode (Optional)

**User Story:** As a user, I want to switch between light and dark themes, so that I can use the dashboard comfortably in different lighting conditions.

#### Acceptance Criteria

1. WHERE Theme switching is enabled, THE Dashboard SHALL provide a toggle control to switch between light and dark Theme.
2. WHEN the user activates the theme toggle, THE Dashboard SHALL apply the selected Theme to all visible UI elements immediately.
3. WHEN the user activates the theme toggle, THE Dashboard SHALL persist the selected Theme to Local_Storage.
4. WHEN the Dashboard loads, THE Dashboard SHALL restore the previously saved Theme from Local_Storage.
5. IF no Theme preference is stored in Local_Storage, THEN THE Dashboard SHALL apply the Theme that matches the operating system's `prefers-color-scheme` media query.

---

### Requirement 7: Configurable Timer Duration (Optional)

**User Story:** As a user, I want to change the Pomodoro timer duration, so that I can adapt the session length to my workflow.

#### Acceptance Criteria

1. WHERE timer configuration is enabled, THE Focus_Timer SHALL provide an input control to set a custom countdown duration in whole minutes.
2. WHEN the user sets a custom duration and activates the reset control, THE Focus_Timer SHALL apply the new duration as the countdown start value.
3. IF the user enters a duration less than 1 minute or greater than 120 minutes, THEN THE Focus_Timer SHALL reject the value and display an inline validation message.
4. WHEN a valid custom duration is set, THE Focus_Timer SHALL persist the duration to Local_Storage.
5. WHEN the Dashboard loads, THE Focus_Timer SHALL restore the previously saved custom duration from Local_Storage.

---

### Requirement 8: Task Sorting (Optional)

**User Story:** As a user, I want to sort my tasks, so that I can prioritize and organize my to-do list efficiently.

#### Acceptance Criteria

1. WHERE task sorting is enabled, THE Todo_List SHALL provide a sort control with at minimum the options: "Default (creation order)", "Alphabetical (A–Z)", and "Completed last".
2. WHEN the user selects a sort option, THE Todo_List SHALL reorder the displayed Task list according to the selected criterion immediately.
3. WHEN the user selects a sort option, THE Todo_List SHALL persist the selected sort preference to Local_Storage.
4. WHEN the Dashboard loads, THE Todo_List SHALL restore and apply the previously saved sort preference from Local_Storage.
5. WHILE a non-default sort is active, THE Todo_List SHALL maintain the sort order when Tasks are added, edited, or completed.

---

## Technical Constraints

- **TC-1**: THE Dashboard SHALL be implemented using only HTML, CSS, and Vanilla JavaScript with no external frameworks or libraries.
- **TC-2**: THE Dashboard SHALL function correctly in the latest stable versions of Chrome, Firefox, Edge, and Safari.
- **TC-3**: THE Dashboard SHALL be usable as a standalone HTML file opened directly in a browser or as a browser extension.
- **TC-4**: THE Dashboard SHALL use exactly one CSS file located at `css/styles.css` and exactly one JavaScript file located at `js/app.js`.

## Non-Functional Requirements

- **NFR-1 (Simplicity)**: THE Dashboard SHALL require no installation, build step, or configuration to run.
- **NFR-2 (Performance)**: WHEN the user interacts with any Widget, THE Dashboard SHALL reflect the change in the UI within 100ms.
- **NFR-3 (Visual Design)**: THE Dashboard SHALL apply a clear visual hierarchy with readable typography and sufficient color contrast between text and background.
