---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q736
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 36
question_label: '36'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q736.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

36. Find the equation of the **normal line** (line perpendicular to the tangent line) to the curve $8(x^2 + y^2)^2 = 100(x^2 - y^2)$ at $(3, 1)$.

## Hint

Differentiate implicitly to get the tangent slope, take its negative reciprocal for the normal slope, then use point-slope form.

## Solution

The point is on the curve, since $8(9 + 1)^2 = 800 = 100(9 - 1)$.

Differentiate both sides with respect to $x$:

$$8 \cdot 2(x^2 + y^2)(2x + 2yy') = 100(2x - 2yy').$$

Divide by $8$ and collect terms:

$$4(x^2 + y^2)(x + yy') = 25(x - yy').$$

At $(3, 1)$, with $x^2 + y^2 = 10$:

$$40(3 + y') = 25(3 - y') \iff 120 + 40y' = 75 - 25y' \iff 65y' = -45 \iff y' = -\frac{9}{13}.$$

The tangent slope is $-\dfrac{9}{13}$, so the normal slope is $\dfrac{13}{9}$. The normal line through $(3, 1)$ is

$$y - 1 = \frac{13}{9}(x - 3) \iff 9y - 9 = 13x - 39 \iff 13x - 9y = 30.$$
