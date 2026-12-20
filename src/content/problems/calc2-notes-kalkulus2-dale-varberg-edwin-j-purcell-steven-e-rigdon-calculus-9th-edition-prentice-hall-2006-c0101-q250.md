---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q250
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 50
question_label: '50'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q250.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 115 / book p. 106)"
has_diagram: false
---

## Problem

Find $\Delta y$ for the given values of $x_1$ and $x_2$ (see Example 7).

$y = \cos 2x$, $x_1 = 0.571$, $x_2 = 0.573$

## Hint

$\Delta y = \cos(2 \cdot 0.573) - \cos(2 \cdot 0.571)$, evaluated in radians.

## Solution

$y(0.571) = \cos 1.142 \approx 0.41578$ and $y(0.573) = \cos 1.146 \approx 0.41214$. Hence
$$\Delta y \approx 0.41214 - 0.41578 = -0.00364.$$
The negative sign is expected because $\cos 2x$ is decreasing near $x = 0.57$, where $2x$ is close to $1.14$ radians and the sine is positive.
