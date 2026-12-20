---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q268"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q268.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 339)"
rubric_files: []
has_diagram: false
---
## Problem

In Problems 15–26, find the integrals (see Examples 4, 5, and 6).

$\displaystyle\int_0^1 \frac{t + 1}{2t^2 + 4t + 3}\,dt$

## Hint

The denominator has derivative $4t + 4 = 4(t + 1)$, which matches the numerator up to a constant.

## Solution

Let $u = 2t^2 + 4t + 3$, $du = (4t + 4)\,dt = 4(t + 1)\,dt$. Then
$$\int_0^1 \frac{t + 1}{2t^2 + 4t + 3}\,dt = \frac{1}{4}\int \frac{du}{u} = \frac{1}{4}\left[\ln(2t^2 + 4t + 3)\right]_0^1.$$

At $t = 1$ the denominator equals $2 + 4 + 3 = 9$, and at $t = 0$ it equals $3$, so
$$\frac{1}{4}(\ln 9 - \ln 3) = \frac{1}{4}\ln 3.$$

$$\boxed{\frac{1}{4}\ln 3}$$
