---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q716
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q716.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

In Problems 13-18, find the equation of the tangent line at the indicated point (see Example 3).

16. $y + \cos(xy^2) + 3x^2 = 4$, $(1, 0)$

## Hint

Differentiate implicitly with the Chain Rule on $\cos(xy^2)$, then substitute $x = 1$ and $y = 0$.

## Solution

Differentiate both sides with respect to $x$:

$$y' - \sin(xy^2)\left(y^2 + 2xyy'\right) + 6x = 0.$$

At $(1, 0)$ we have $xy^2 = 0$ and $\sin(0) = 0$, so

$$y' - 0 + 6 = 0 \iff y' = -6.$$

The tangent line through $(1, 0)$ with slope $-6$ is

$$y = -6(x - 1) \iff y = -6x + 6.$$
