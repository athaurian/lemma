---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q018"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 18
question_label: "11.6 Exercise 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q018.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the lines

$$\frac{x-1}{-4} = \frac{y-2}{3} = \frac{z-4}{-2}$$

and

$$\frac{x-2}{-1} = \frac{y-1}{1} = \frac{z+2}{6}$$

intersect, and find the equation of the plane that they determine.

## Hint

Parametrize both lines and solve two of the three coordinate equations. The plane through the intersection point has normal equal to the cross product of the two directions.

## Solution

Write the first line as $(1-4s,\,2+3s,\,4-2s)$ and the second as $(2-u,\,1+u,\,-2+6u)$. The equations $2+3s = 1+u$ and $1-4s = 2-u$ give $u = 1+3s$ and then $s = 0$, so $u = 1$. The third coordinate agrees: $4-2(0) = 4 = -2+6(1)$. Hence the lines meet at $(1,2,4)$.

Their directions are $(-4,3,-2)$ and $(-1,1,6)$, so a normal is

$$(-4,3,-2) \times (-1,1,6) = (20,26,-1).$$

Through $(1,2,4)$:

$$20(x-1) + 26(y-2) - (z-4) = 0, \qquad \text{so} \qquad 20x+26y-z = 68.$$
