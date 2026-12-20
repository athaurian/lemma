---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q110
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 10
question_label: '10'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q110.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 107 / book p. 98)"
has_diagram: false
---

## Problem

Find the slopes of the tangent lines to the curve $y = x^3 - 3x$ at the points where $x = -2, -1, 0, 1, 2$.

## Hint

Compute the slope at a general point $x$ from the limit of the difference quotient, then substitute the five values.

## Solution

The slope at a general point $x$ is
$$\lim_{h \to 0} \frac{((x + h)^3 - 3(x + h)) - (x^3 - 3x)}{h} = \lim_{h \to 0} (3x^2 + 3xh + h^2 - 3) = 3x^2 - 3.$$
Substituting the five points gives

$$x = -2:\ 9, \qquad x = -1:\ 0, \qquad x = 0:\ -3, \qquad x = 1:\ 0, \qquad x = 2:\ 9.$$
