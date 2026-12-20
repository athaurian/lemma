---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q248"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 5
question_label: "Sample Test 5"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q248.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-12, evaluate the indicated integrals.

$$\int_2^8 z(2z^2 - 3)^{1/3}\,dz$$

## Hint

Substitute $u = 2z^2 - 3$.

## Solution

Let $u = 2z^2 - 3$, so $du = 4z\,dz$. The limits become $u = 5$ and $u = 125$.
$$\frac14\int_5^{125} u^{1/3}\,du = \frac14\cdot\frac34\left[u^{4/3}\right]_5^{125} = \frac{3}{16}\left(125^{4/3} - 5^{4/3}\right) = \boxed{\frac{3}{16}\left(625 - 5\sqrt[3]{5}\right)} \approx 115.584.$$
