---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q615
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q615.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

In Problems 9-16, find $f''(2)$.

$f(s) = s(1 - s^2)^3$

## Hint

Use the product rule with the chain rule, then simplify before differentiating again.

## Solution

$$f'(s) = (1 - s^2)^3 + s \cdot 3(1 - s^2)^2 \cdot (-2s) = (1 - s^2)^3 - 6s^2(1 - s^2)^2$$

Differentiate term by term:

$$f''(s) = 3(1 - s^2)^2(-2s) - 12s(1 - s^2)^2 - 6s^2 \cdot 2(1 - s^2)(-2s)$$

$$f''(s) = -6s(1 - s^2)^2 - 12s(1 - s^2)^2 + 24s^3(1 - s^2) = -18s(1 - s^2)^2 + 24s^3(1 - s^2)$$

Expanding gives the equivalent form $f''(s) = -42s^5 + 60s^3 - 18s$. At $s = 2$, with $(1 - s^2) = -3$:

$$f''(2) = -18(2)(9) + 24(8)(-3) = -324 - 576 = -900$$
