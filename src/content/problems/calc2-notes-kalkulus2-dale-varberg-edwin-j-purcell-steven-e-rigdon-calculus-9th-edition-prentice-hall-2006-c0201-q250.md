---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q250"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 73
question_label: "Sample Test 73"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q250.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 222)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 68-74, solve the differential equation subject to the indicated condition.

$$\frac{dy}{dx} = \frac{6x - x^3}{2y}; \quad y = 3 \text{ at } x = 0$$

## Hint

Separate: $2y\,dy = (6x - x^3)\,dx$.

## Solution

Separate: $2y\,dy = (6x - x^3)\,dx$, so
$$y^2 = 3x^2 - \frac{x^4}{4} + C.$$
At $(0,3)$: $9 = C$. Hence
$$\boxed{y = \sqrt{9 + 3x^2 - \frac{x^4}{4}}}$$
(the positive branch, since $y(0) = 3 > 0$).
