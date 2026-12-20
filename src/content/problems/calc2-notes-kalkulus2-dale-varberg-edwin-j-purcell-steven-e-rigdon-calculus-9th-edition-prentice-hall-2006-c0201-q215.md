---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q215"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 38
question_label: "Sample Test 38"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 220)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sketch the graph of a function $F$ that has all the following properties:

(a) $F$ is everywhere continuous;

(b) $F(-1) = 6$, $F(3) = -2$;

(c) $F'(x) < 0$ for $x < -1$, $F'(-1) = F'(3) = -2$, $F'(7) = 0$;

(d) $F''(x) < 0$ for $x < -1$, $F''(x) = 0$ for $-1 < x < 3$, $F''(x) > 0$ for $x > 3$.

## Hint

On $(-1,3)$ the second derivative is zero, so $F$ is linear there; use $F'(-1) = F'(3) = -2$.

## Solution

On $(-1, 3)$, $F'' = 0$ and $F' = -2$ (constant), so $F$ is the line $F(x) = 6 - 2(x+1)$; indeed $F(3) = 6 - 8 = -2$, consistent with (b).

- For $x < -1$: $F$ is concave down with $F' < 0$, decreasing toward $(-1,6)$ with slope $-2$.
- On $(-1,3)$: a straight segment of slope $-2$ from $(-1,6)$ to $(3,-2)$.
- For $x > 3$: $F$ is concave up with $F'(3) = -2$ and $F'(7) = 0$, so it keeps decreasing until $x = 7$ (a minimum there) and increases afterwards.

Sketch: a concave-down decreasing curve approaching $(-1,6)$, a straight diagonal segment to $(3,-2)$, then a concave-up curve flattening at $x = 7$ and rising.
