---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q343"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q343.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 48)"
rubric_files: []
has_diagram: false
---

## Problem

Write $p(x) = 1/\sqrt{x^2 + 1}$ as a composite of four functions.

## Hint

Break the expression into four successive operations: square, add one, square root, reciprocal.

## Solution

Take
$$f(x) = x^2, \qquad g(u) = u + 1, \qquad h(v) = \sqrt{v}, \qquad k(w) = \frac{1}{w}.$$
Then
$$k(h(g(f(x)))) = k\left(h(x^2 + 1)\right) = k\left(\sqrt{x^2 + 1}\right) = \frac{1}{\sqrt{x^2 + 1}} = p(x).$$
