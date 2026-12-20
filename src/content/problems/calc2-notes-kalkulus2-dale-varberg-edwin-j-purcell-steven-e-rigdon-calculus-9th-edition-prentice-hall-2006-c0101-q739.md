---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q739
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 39
question_label: '39'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q739.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

39. Find $y''$ at $(2, 1)$ if $2x^2y - 4y^3 = 4$ (see Problem 37).

## Hint

Find $y'$ implicitly, evaluate it at the point, then differentiate again and substitute both $x$, $y$ and $y'$.

## Solution

Differentiate implicitly:

$$4xy + 2x^2y' - 12y^2y' = 0 \iff y' = \frac{4xy}{12y^2 - 2x^2} = \frac{2xy}{6y^2 - x^2}.$$

At $(2, 1)$:

$$y' = \frac{4}{6 - 4} = 2.$$

Differentiate $4xy + \left(2x^2 - 12y^2\right)y' = 0$ once more:

$$4y + 4xy' + \left(4x - 24yy'\right)y' + \left(2x^2 - 12y^2\right)y'' = 0.$$

Solve for $y''$:

$$y'' = -\frac{4y + 8xy' - 24y(y')^2}{2x^2 - 12y^2}.$$

At $(2, 1)$ with $y' = 2$:

$$y'' = -\frac{4 + 32 - 96}{8 - 12} = -\frac{-60}{-4} = -15.$$
