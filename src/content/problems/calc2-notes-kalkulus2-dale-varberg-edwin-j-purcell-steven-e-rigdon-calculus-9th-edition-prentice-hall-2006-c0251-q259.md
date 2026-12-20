---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q259"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 16
question_label: "Sample Test 16"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q259.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $f(x) = 3x^2\sqrt{x^3 - 4}$, find the average value of $f$ on $[2, 5]$.

## Hint

The average value is $\frac{1}{b-a}\int_a^b f(x)\,dx$. Substitute $u = x^3 - 4$.

## Solution

The average value is
$$\frac{1}{5 - 2}\int_2^5 3x^2\sqrt{x^3 - 4}\,dx.$$
With $u = x^3 - 4$, $du = 3x^2\,dx$, the limits become $u = 4$ and $u = 121$:
$$\frac13\int_4^{121} u^{1/2}\,du = \frac13\cdot\frac23\left[u^{3/2}\right]_4^{121} = \frac29\left(121^{3/2} - 4^{3/2}\right) = \frac29(1331 - 8) = \boxed{294}.$$
