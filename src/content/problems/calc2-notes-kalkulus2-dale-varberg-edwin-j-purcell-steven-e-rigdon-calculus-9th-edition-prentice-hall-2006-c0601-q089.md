---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q089"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 57
question_label: "11.7 Exercise 57"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q089.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the motion of a particle along a helix given by $\mathbf{r}(t) = \sin t\,\mathbf{i} + \cos t\,\mathbf{j} + (t^2-3t+2)\,\mathbf{k}$, where the $\mathbf{k}$ component measures the height in meters above the ground and $t \ge 0$. If the particle leaves the helix and moves along the line tangent to the helix when it is 12 meters above the ground, give the direction vector for the line.

## Hint

Solve $t^2-3t+2 = 12$ for $t \ge 0$, then evaluate $\mathbf{r}'(t)$.

## Solution

Set $t^2-3t+2 = 12$, that is $t^2-3t-10 = 0 = (t-5)(t+2)$. Since $t \ge 0$, $t = 5$.

$$\mathbf{r}'(t) = \cos t\,\mathbf{i} - \sin t\,\mathbf{j} + (2t-3)\,\mathbf{k}, \qquad \mathbf{r}'(5) = \cos 5\,\mathbf{i} - \sin 5\,\mathbf{j} + 7\,\mathbf{k}.$$

So a direction vector for the line is $(\cos 5,\, -\sin 5,\, 7)$.
