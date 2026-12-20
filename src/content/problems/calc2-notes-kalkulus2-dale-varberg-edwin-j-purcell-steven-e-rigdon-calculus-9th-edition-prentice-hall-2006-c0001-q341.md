---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q341"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q341.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 48)"
rubric_files: []
has_diagram: false
---

## Problem

Find $f$ and $g$ so that $p = f \circ g$.

(a) $p(x) = \dfrac{2}{(x^2 + x + 1)^3}$
(b) $p(x) = \dfrac{1}{x^3 + 3x}$

## Hint

Choose $g$ to be the inner expression (the denominator base) and $f$ the outer operation applied to it.

## Solution

(a) Take $g(x) = x^2 + x + 1$ and $f(u) = 2/u^3$. Then $(f \circ g)(x) = \dfrac{2}{(x^2 + x + 1)^3} = p(x)$.

(b) Take $g(x) = x^3 + 3x$ and $f(u) = 1/u$. Then $(f \circ g)(x) = \dfrac{1}{x^3 + 3x} = p(x)$.
