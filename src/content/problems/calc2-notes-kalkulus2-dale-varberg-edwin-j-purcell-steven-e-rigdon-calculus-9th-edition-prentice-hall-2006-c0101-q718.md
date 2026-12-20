---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q718
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q718.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

In Problems 13-18, find the equation of the tangent line at the indicated point (see Example 3).

18. $\sqrt{y} + xy^2 = 5$, $(4, 1)$

## Hint

Differentiate implicitly, remembering that $\dfrac{d}{dx}\left(\sqrt{y}\right) = \dfrac{y'}{2\sqrt{y}}$.

## Solution

Differentiate both sides with respect to $x$:

$$\frac{y'}{2\sqrt{y}} + y^2 + 2xyy' = 0.$$

At $(4, 1)$:

$$\frac{y'}{2} + 1 + 8y' = 0 \iff \frac{17}{2}y' = -1 \iff y' = -\frac{2}{17}.$$

The tangent line through $(4, 1)$ with slope $-\dfrac{2}{17}$ is

$$y - 1 = -\frac{2}{17}(x - 4) \iff 17y - 17 = -2x + 8 \iff 2x + 17y = 25.$$
