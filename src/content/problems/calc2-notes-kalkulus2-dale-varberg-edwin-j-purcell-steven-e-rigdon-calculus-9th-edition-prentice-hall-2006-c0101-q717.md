---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q717
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q717.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

In Problems 13-18, find the equation of the tangent line at the indicated point (see Example 3).

17. $x^{2/3} - y^{2/3} - 2y = 2$, $(1, -1)$

## Hint

Differentiate implicitly using the Power Rule with exponent $2/3$, then evaluate, noting that $(-1)^{-1/3} = -1$.

## Solution

Differentiate both sides with respect to $x$:

$$\frac{2}{3}x^{-1/3} - \frac{2}{3}y^{-1/3}y' - 2y' = 0.$$

At $(1, -1)$ we have $x^{-1/3} = 1$ and $y^{-1/3} = -1$, so

$$\frac{2}{3} + \frac{2}{3}y' - 2y' = 0 \iff \frac{2}{3} = \frac{4}{3}y' \iff y' = \frac{1}{2}.$$

The tangent line through $(1, -1)$ with slope $\dfrac{1}{2}$ is

$$y + 1 = \frac{1}{2}(x - 1) \iff 2y + 2 = x - 1 \iff x - 2y = 3.$$
