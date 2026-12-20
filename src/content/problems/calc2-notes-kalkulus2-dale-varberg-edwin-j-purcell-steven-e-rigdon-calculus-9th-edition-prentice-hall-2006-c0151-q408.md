---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q408
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 42
question_label: '42'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q408.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

Consider a general quartic curve $y = ax^4 + bx^3 + cx^2 + dx + e$, where $a \ne 0$. What is the maximum number of inflection points that such a curve can have?

## Hint

Inflection points require $y'' = 0$ with a sign change. What kind of expression is $y''$ for a quartic?

## Solution

$$y' = 4ax^3 + 3bx^2 + 2cx + d, \qquad y'' = 12ax^2 + 6bx + 2c.$$
$y''$ is a quadratic (since $a \ne 0$), so it has at most two real zeros; hence there are at most two inflection points.

Two can actually occur: for $y = x^4 - 6x^2$, $y'' = 12x^2 - 12 = 12(x-1)(x+1)$, which changes sign at $x = \pm 1$, giving two inflection points.

$$\boxed{2}$$
