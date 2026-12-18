---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q54"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 54
question_label: "2.5 #6"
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

Suppose that Hilbert's Grand Hotel is fully occupied, but the hotel closes all the even numbered rooms for maintenance. Show that all guests can remain in the hotel.

## Hint

The odd rooms are still available and there are countably many of them. Map the guest in room $n$ to the odd room $2n - 1$.

## Solution

Assign the guest currently in room $n$ to room $2n - 1$. The map $n \mapsto 2n - 1$ is a bijection from $\mathbb{Z}^+$ to the odd positive integers, so every guest receives exactly one odd room and every odd room is used. All even rooms can then be closed for maintenance with no guest evicted.
