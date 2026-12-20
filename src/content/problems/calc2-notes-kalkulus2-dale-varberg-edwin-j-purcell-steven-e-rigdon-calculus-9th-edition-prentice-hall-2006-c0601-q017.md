---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q017"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 17
question_label: "11.6 Exercise 17"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q017.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the equation of the plane that contains the parallel lines

$$\begin{cases} x = -2+2t \\ y = 1+4t \\ z = 2-t \end{cases} \qquad \text{and} \qquad \begin{cases} x = 2-2t \\ y = 3-4t \\ z = 1+t \end{cases}$$

## Hint

The normal is perpendicular to the common direction and to the vector joining one point of each line.

## Solution

One point on each line is $P_1 = (-2,1,2)$ and $P_2 = (2,3,1)$, and the common direction is $\mathbf{d} = (2,4,-1)$. Then

$$\mathbf{n} = \mathbf{d} \times \overrightarrow{P_1P_2} = (2,4,-1) \times (4,2,-1) = (-2,-2,-12),$$

which we may replace by $(1,1,6)$. Using $P_1$,

$$(x+2) + (y-1) + 6(z-2) = 0,$$

so the plane is

$$x+y+6z = 11.$$
