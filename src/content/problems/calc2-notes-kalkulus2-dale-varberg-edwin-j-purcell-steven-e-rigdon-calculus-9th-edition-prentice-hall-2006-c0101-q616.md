---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q616
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q616.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

In Problems 9-16, find $f''(2)$.

$f(x) = \dfrac{(x + 1)^2}{x - 1}$

## Hint

Use the quotient rule twice, and simplify the numerator of $f'$ before differentiating again.

## Solution

$$f'(x) = \dfrac{2(x + 1)(x - 1) - (x + 1)^2}{(x - 1)^2} = \dfrac{(x + 1)(x - 3)}{(x - 1)^2} = \dfrac{x^2 - 2x - 3}{(x - 1)^2}$$

Differentiate this quotient:

$$f''(x) = \dfrac{(2x - 2)(x - 1)^2 - 2(x - 1)(x^2 - 2x - 3)}{(x - 1)^4} = \dfrac{(2x - 2)(x - 1) - 2(x^2 - 2x - 3)}{(x - 1)^3}$$

$$f''(x) = \dfrac{2(x - 1)^2 - 2(x^2 - 2x - 3)}{(x - 1)^3} = \dfrac{2(x^2 - 2x + 1 - x^2 + 2x + 3)}{(x - 1)^3} = \dfrac{8}{(x - 1)^3}$$

At $x = 2$:

$$f''(2) = \dfrac{8}{1} = 8$$
