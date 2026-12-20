---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q270"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q270.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 339)"
rubric_files: []
has_diagram: false
---
## Problem

In Problems 15–26, find the integrals (see Examples 4, 5, and 6).

$\displaystyle\int \frac{x^2 + x}{2x - 1}\,dx$

## Hint

Divide the numerator by $2x - 1$ before integrating.

## Solution

Long division gives
$$\frac{x^2 + x}{2x - 1} = \frac{x}{2} + \frac{3}{4} + \frac{3/4}{2x - 1},$$
because $x^2 + x = (2x - 1)\left(\frac{x}{2} + \frac{3}{4}\right) + \frac{3}{4}$.

Therefore
$$\int \frac{x^2 + x}{2x - 1}\,dx = \frac{x^2}{4} + \frac{3x}{4} + \frac{3}{8}\ln|2x - 1| + C,$$
where the last coefficient comes from $\frac{3}{4}\int\frac{dx}{2x - 1} = \frac{3}{4} \cdot \frac{1}{2}\ln|2x - 1|$.

$$\boxed{\frac{x^2}{4} + \frac{3x}{4} + \frac{3}{8}\ln|2x - 1| + C}$$
