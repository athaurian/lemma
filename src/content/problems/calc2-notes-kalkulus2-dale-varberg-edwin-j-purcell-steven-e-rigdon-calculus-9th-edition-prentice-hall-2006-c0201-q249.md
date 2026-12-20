---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q249"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 72
question_label: "Sample Test 72"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q249.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 222)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 68-74, solve the differential equation subject to the indicated condition.

$$\frac{dy}{dt} = t^2y^4; \quad y = 1 \text{ at } t = 1$$

## Hint

Separate: $y^{-4}\,dy = t^2\,dt$.

## Solution

Separate: $y^{-4}\,dy = t^2\,dt$, so
$$-\frac{1}{3y^3} = \frac{t^3}{3} + C.$$
At $(1,1)$: $-\frac13 = \frac13 + C$, so $C = -\frac23$ and
$$-\frac{1}{3y^3} = \frac{t^3 - 2}{3} \quad\Longrightarrow\quad \boxed{y = (2 - t^3)^{-1/3}}.$$
