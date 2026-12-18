---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q56"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 56
question_label: "2.5 #8"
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

Show that a countably infinite number of guests arriving at Hilbert's fully occupied Grand Hotel can be given rooms without evicting any current guest.

## Hint

Move the current guest in room $n$ to room $2n$, which frees all odd rooms for the newcomers.

## Solution

Let the new guests be $g_1, g_2, \dots$. Move the current guest in room $n$ to room $2n$. This is injective, so no two current guests collide, and it leaves every odd room free. Assign $g_n$ to room $2n - 1$. The odd rooms are exactly the freed rooms, so all newcomers are housed and every current guest keeps a room.
