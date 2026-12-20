---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q316"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 15
question_label: "14.2 Exercise 15"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q316.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C (x+y+z)\,dx + (x-2y+3z)\,dy + (2x+y-z)\,dz; \quad C \text{ is the line-segment path from } (0,0,0) \text{ to } (2,0,0) \text{ to } (2,3,0) \text{ to } (2,3,4).$$

## Hint

Integrate over the three straight segments separately. On each one two of $dx, dy, dz$ vanish.

## Solution

Segment 1, $(0,0,0)$ to $(2,0,0)$: $y = z = 0$, $dy = dz = 0$, so $\int_0^2 x\,dx = 2$.

Segment 2, $(2,0,0)$ to $(2,3,0)$: $x = 2$, $z = 0$, $dx = dz = 0$, so $\int_0^3 (2-2y)\,dy = [2y-y^2]_0^3 = -3$.

Segment 3, $(2,3,0)$ to $(2,3,4)$: $x = 2$, $y = 3$, $dx = dy = 0$, so $\int_0^4 (7-z)\,dz = [7z - z^2/2]_0^4 = 20$.

Adding, the integral is $2 - 3 + 20 = 19$.
