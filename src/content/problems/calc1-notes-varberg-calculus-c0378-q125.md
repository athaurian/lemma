---
id: "calc1-notes-varberg-calculus-c0378-q125"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.2"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-2"
question_number: 67
question_label: "67"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0378-q125.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The exercise asks for a sketch, which is not reproduced here."
---

## Problem

Find the area of the region bounded by the curves $y = 3e^{-x/3}$, $y = 0$, $x = 0$, and $x = 9$. Make a sketch.

## Hint

Integrate the exponential from 0 to 9.

## Solution

The curve stays above the x-axis, so the area is $\int_0^9 3e^{-x/3}dx = \left[-9e^{-x/3}\right]_0^9 = \boxed{9(1-e^{-3})}$.
