---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q264"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q264.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 339)"
rubric_files: []
has_diagram: false
---
## Problem

In Problems 15–26, find the integrals (see Examples 4, 5, and 6).

$\displaystyle\int \frac{z}{2z^2 + 8}\,dz$

## Hint

Substitute $u = z^2 + 4$ after factoring $2$ from the denominator.

## Solution

Write $2z^2 + 8 = 2(z^2 + 4)$ and let $u = z^2 + 4$, $du = 2z\,dz$:
$$\int \frac{z}{2z^2 + 8}\,dz = \frac{1}{2}\int \frac{z\,dz}{z^2 + 4} = \frac{1}{4}\int \frac{du}{u} = \frac{1}{4}\ln u + C = \frac{1}{4}\ln(z^2 + 4) + C.$$

$$\boxed{\frac{1}{4}\ln(z^2 + 4) + C}$$
