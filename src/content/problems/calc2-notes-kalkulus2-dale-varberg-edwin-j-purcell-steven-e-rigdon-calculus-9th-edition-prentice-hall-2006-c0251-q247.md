---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q247"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 4
question_label: "Sample Test 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q247.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 271)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-12, evaluate the indicated integrals.

$$\int_4^9 y\sqrt{y^2 - 4}\,dy$$

## Hint

Substitute $u = y^2 - 4$.

## Solution

Let $u = y^2 - 4$, so $du = 2y\,dy$. The limits become $u = 12$ and $u = 77$.
$$\frac12\int_{12}^{77} u^{1/2}\,du = \frac12\cdot\frac23\left[u^{3/2}\right]_{12}^{77} = \frac13\left(77^{3/2} - 12^{3/2}\right) = \boxed{\frac{77\sqrt{77} - 24\sqrt3}{3}} \approx 211.368.$$
