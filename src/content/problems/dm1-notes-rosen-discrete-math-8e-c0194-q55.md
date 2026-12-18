---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q55"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 55
question_label: "2.5 #7"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 209)"
has_diagram: false
---

## Problem

Suppose that Hilbert's Grand Hotel is fully occupied on the day the hotel expands to a second building which also contains a countably infinite number of rooms. Show that the current guests can be spread out to fill every room of the two buildings of the hotel.

## Hint

Interleave: send the guest in room $n$ to an odd room in one building or an even room in the other, so that every room of both buildings is covered exactly once.

## Solution

Number the current guests $1, 2, 3, \dots$ and label the rooms of the two buildings $(1, m)$ and $(2, m)$ for $m \ge 1$. Assign guest $2m - 1$ to room $(1, m)$ and guest $2m$ to room $(2, m)$.

This is a bijection between the guests and the rooms of the two buildings: every guest receives exactly one room and every room receives exactly one guest. Every room of both buildings is filled and no guest is evicted.
