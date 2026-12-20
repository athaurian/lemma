---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q564
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 64
question_label: '64'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q564.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

Find the equation of the tangent line to $y = (x^2 + 1)^3(x^4 + 1)^2$ at $(1, 32)$.

## Hint

Use the Product Rule together with the Chain Rule on each factor, then evaluate at $x = 1$.

## Solution

Let $u = x^2 + 1$ and $v = x^4 + 1$, so $y = u^3v^2$. Then

$$y' = 3u^2 \cdot (2x) \cdot v^2 + u^3 \cdot 2v \cdot (4x^3) = 6x(x^2+1)^2(x^4+1)^2 + 8x^3(x^2+1)^3(x^4+1).$$

At $x = 1$: $u = 2$ and $v = 2$, so

$$y'(1) = 6(4)(4) + 8(8)(2) = 96 + 128 = 224.$$

The tangent line through $(1, 32)$ is

$$y - 32 = 224(x - 1),$$

that is,

$$y = 224x - 192.$$

Check: at $x = 1$, $224 - 192 = 32$.
