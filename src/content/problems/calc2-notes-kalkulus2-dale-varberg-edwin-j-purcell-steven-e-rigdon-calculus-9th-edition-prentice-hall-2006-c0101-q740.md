---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q740
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 40
question_label: '40'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q740.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

40. Use implicit differentiation twice to find $y''$ at $(3, 4)$ if $x^2 + y^2 = 25$.

## Hint

The first derivative is $y' = -x/y$. Differentiate that quotient, or differentiate $x + yy' = 0$ again.

## Solution

Differentiate implicitly:

$$2x + 2yy' = 0 \iff x + yy' = 0 \iff y' = -\frac{x}{y}.$$

Differentiate $x + yy' = 0$ again:

$$1 + (y')^2 + yy'' = 0 \iff y'' = -\frac{1 + (y')^2}{y}.$$

At $(3, 4)$, $y' = -\dfrac{3}{4}$, so

$$y'' = -\frac{1 + \dfrac{9}{16}}{4} = -\frac{25/16}{4} = -\frac{25}{64}.$$
