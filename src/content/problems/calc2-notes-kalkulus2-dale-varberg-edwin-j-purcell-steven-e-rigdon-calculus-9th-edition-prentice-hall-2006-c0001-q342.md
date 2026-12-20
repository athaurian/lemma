---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q342"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q342.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 48)"
rubric_files: []
has_diagram: false
---

## Problem

Write $p(x) = 1/\sqrt{x^2 + 1}$ as a composite of three functions in two different ways.

## Hint

Split the operations "square, add one, take the square root, take the reciprocal" into three stages in two different groupings.

## Solution

First way: $f(x) = x^2 + 1$, $g(u) = \sqrt{u}$, $h(v) = 1/v$. Then
$$h(g(f(x))) = h\left(\sqrt{x^2 + 1}\right) = \frac{1}{\sqrt{x^2 + 1}} = p(x).$$

Second way: $f(x) = x^2$, $g(u) = u + 1$, $h(v) = 1/\sqrt{v}$. Then
$$h(g(f(x))) = h(x^2 + 1) = \frac{1}{\sqrt{x^2 + 1}} = p(x).$$
