---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q335"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q335.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 48)"
rubric_files: []
has_diagram: false
---

## Problem

If $g(x) = x^2 + 1$, find formulas for $g^3(x)$ and $(g \circ g \circ g)(x)$.

## Hint

$g^3(x)$ means $[g(x)]^3$, while $(g \circ g \circ g)(x)$ means $g(g(g(x)))$.

## Solution

$g^3(x) = [g(x)]^3 = (x^2 + 1)^3 = x^6 + 3x^4 + 3x^2 + 1$.

For the composition, $g(g(x)) = (x^2 + 1)^2 + 1 = x^4 + 2x^2 + 2$, so
$$(g \circ g \circ g)(x) = g(x^4 + 2x^2 + 2) = (x^4 + 2x^2 + 2)^2 + 1 = x^8 + 4x^6 + 8x^4 + 8x^2 + 5.$$
