---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q713
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 13
question_label: '13'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q713.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

In Problems 13-18, find the equation of the tangent line at the indicated point (see Example 3).

13. $x^3y + y^3x = 30$, $(1, 3)$

## Hint

Differentiate implicitly, evaluate the derivative at the given point, then use the point-slope form of a line.

## Solution

Differentiate both sides with respect to $x$:

$$3x^2y + x^3y' + 3y^2y'x + y^3 = 0.$$

At $(1, 3)$:

$$3(1)(3) + (1)y' + 3(9)y'(1) + 27 = 0,$$

$$9 + 27 + 28y' = 0 \iff y' = -\frac{36}{28} = -\frac{9}{7}.$$

The tangent line through $(1, 3)$ with slope $-\dfrac{9}{7}$ is

$$y - 3 = -\frac{9}{7}(x - 1) \iff 7y - 21 = -9x + 9 \iff 9x + 7y = 30.$$
