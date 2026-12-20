---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q407"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps113"
question_number: 81
question_label: "11.3 Exercise 81"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 583)"
rubric_files: []
has_diagram: false
---

## Problem

81. A weight of $30$ pounds is suspended by three wires with resulting tensions $3\mathbf{i} + 4\mathbf{j} + 15\mathbf{k}$, $-8\mathbf{i} - 2\mathbf{j} + 10\mathbf{k}$, and $a\mathbf{i} + b\mathbf{j} + c\mathbf{k}$. Determine $a$, $b$, and $c$ so that the net force is straight up.

## Hint

The horizontal components must cancel, and the vertical components must balance the $30$-pound weight.

## Solution

The sum of the tensions is

$$\langle 3 - 8 + a,\, 4 - 2 + b,\, 15 + 10 + c\rangle = \langle a - 5,\, b + 2,\, c + 25\rangle.$$

Adding the weight $\langle 0, 0, -30\rangle$, the net force is

$$\langle a - 5,\, b + 2,\, c - 5\rangle.$$

For it to be straight up the horizontal components must vanish, and for equilibrium the vertical component must vanish:

$$a = 5, \qquad b = -2, \qquad c = 5.$$

(With $c > 5$ the net force is straight up but nonzero.)
