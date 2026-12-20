---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q738
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 38
question_label: '38'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q738.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

38. Find $y''$ if $x^3 - 4y^2 + 3 = 0$ (see Problem 37).

## Hint

Find $y'$ implicitly, then differentiate again and substitute the expression for $y'$.

## Solution

Differentiate implicitly:

$$3x^2 - 8yy' = 0 \iff y' = \frac{3x^2}{8y}.$$

Differentiate once more, using the Quotient Rule and then substituting $y'$:

$$y'' = \frac{6x \cdot 8y - 3x^2 \cdot 8y'}{(8y)^2} = \frac{48xy - 24x^2y'}{64y^2} = \frac{3x}{4y} - \frac{3x^2y'}{8y^2}.$$

Substitute $y' = \dfrac{3x^2}{8y}$:

$$y'' = \frac{3x}{4y} - \frac{3x^2}{8y^2}\cdot\frac{3x^2}{8y} = \frac{3x}{4y} - \frac{9x^4}{64y^3} = \frac{48xy^2 - 9x^4}{64y^3}.$$

Equivalently,

$$y'' = \frac{3x\left(16y^2 - 3x^3\right)}{64y^3}.$$

Since $x^3 = 4y^2 - 3$ on the curve, this is also $y'' = \dfrac{3x\left(4y^2 + 9\right)}{64y^3}$.
