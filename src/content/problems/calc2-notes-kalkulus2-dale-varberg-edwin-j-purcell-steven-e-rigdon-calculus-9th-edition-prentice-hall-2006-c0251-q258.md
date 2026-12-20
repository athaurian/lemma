---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q258"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 15
question_label: "Sample Test 15"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q258.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate $$\int_0^3 \left(2 - \sqrt{x + 1}\right)^2 dx.$$

## Hint

Expand the square before integrating.

## Solution

Expand:
$$\left(2 - \sqrt{x+1}\right)^2 = 4 - 4\sqrt{x+1} + (x + 1) = x + 5 - 4\sqrt{x+1}.$$
So
$$\int_0^3 \left(x + 5 - 4\sqrt{x+1}\right)dx = \left[\frac{x^2}{2} + 5x - \frac83(x+1)^{3/2}\right]_0^3 = \left(\frac92 + 15 - \frac{64}{3}\right) - \left(0 + 0 - \frac83\right) = \boxed{\frac56}.$$
