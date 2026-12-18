---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q53"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 53
question_label: "2.5 #5"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 209)"
has_diagram: false
---

## Problem

Show that a finite group of guests arriving at Hilbert's fully occupied Grand Hotel can be given rooms without evicting any current guest.

## Hint

Shift every current guest up by the number of new arrivals, freeing the first rooms.

## Solution

Suppose $m$ new guests arrive and every room is occupied. Move the guest in room $n$ to room $n + m$ for every $n \ge 1$. This map is injective, so no two guests share a room, and it frees rooms $1, \dots, m$, which we assign to the $m$ new guests. Every current guest keeps a room, so nobody is evicted.
