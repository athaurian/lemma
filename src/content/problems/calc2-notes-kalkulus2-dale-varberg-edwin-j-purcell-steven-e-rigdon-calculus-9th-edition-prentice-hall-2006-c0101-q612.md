---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q612
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 12
question_label: '12'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q612.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 138 / book p. 129)"
has_diagram: false
---

## Problem

In Problems 9-16, find $f''(2)$.

$f(u) = \dfrac{2u^2}{5 - u}$

## Hint

Use the quotient rule twice, simplifying the first derivative before differentiating again.

## Solution

By the quotient rule,

$$f'(u) = \dfrac{4u(5 - u) + 2u^2}{(5 - u)^2} = \dfrac{20u - 2u^2}{(5 - u)^2}$$

Differentiate this quotient:

$$f''(u) = \dfrac{(20 - 4u)(5 - u)^2 + 2(20u - 2u^2)(5 - u)}{(5 - u)^4}$$

Cancel one factor of $5 - u$:

$$f''(u) = \dfrac{(20 - 4u)(5 - u) + 2(20u - 2u^2)}{(5 - u)^3} = \dfrac{100 - 40u + 4u^2 + 40u - 4u^2}{(5 - u)^3} = \dfrac{100}{(5 - u)^3}$$

At $u = 2$:

$$f''(2) = \dfrac{100}{27}$$
