---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q183"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 57
question_label: "57"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

57. The function INT is found on some calculators, where $\mathrm{INT}(x) = \lfloor x \rfloor$ when $x$ is a nonnegative real number and $\mathrm{INT}(x) = \lceil x \rceil$ when $x$ is a negative real number. Show that this INT function satisfies the identity $\mathrm{INT}(-x) = -\mathrm{INT}(x)$.

## Hint

Split into cases $x > 0$, $x = 0$, $x < 0$, and use Exercise 56 for the negative case.

## Solution

Case $x > 0$: then $-x < 0$, so $\mathrm{INT}(-x) = \lceil -x \rceil = -\lfloor x \rfloor = -\mathrm{INT}(x)$ (using Exercise 56).

Case $x = 0$: $\mathrm{INT}(0) = \lfloor 0 \rfloor = 0$, so both sides are 0.

Case $x < 0$: then $-x > 0$, so $\mathrm{INT}(-x) = \lfloor -x \rfloor = -\lceil x \rceil = -\mathrm{INT}(x)$.

Hence $\mathrm{INT}(-x) = -\mathrm{INT}(x)$ for every real $x$.
