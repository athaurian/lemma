---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q340"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q340.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 48)"
rubric_files: []
has_diagram: false
---

## Problem

Find $f$ and $g$ so that $F = g \circ f$. (See Example 3.)

(a) $F(x) = \sqrt{x + 7}$
(b) $F(x) = (x^2 + x)^{15}$

## Hint

Look for an inner expression that is computed first and an outer operation applied to it.

## Solution

(a) Take $f(x) = x + 7$ and $g(u) = \sqrt{u}$. Then $(g \circ f)(x) = g(x + 7) = \sqrt{x + 7} = F(x)$.

(b) Take $f(x) = x^2 + x$ and $g(u) = u^{15}$. Then $(g \circ f)(x) = g(x^2 + x) = (x^2 + x)^{15} = F(x)$.
