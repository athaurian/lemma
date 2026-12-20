---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q475"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 22
question_label: "11.5 Exercise 22"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q475.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 596)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-30, find the velocity $\mathbf{v}$, acceleration $\mathbf{a}$, and speed $s$ at the indicated time $t = t_1$.

22. $\mathbf{r}(t) = t^3\,\mathbf{i} + (6t^2 - 5)^3\,\mathbf{j} + t\,\mathbf{k}$; $t_1 = 1$

## Hint

Differentiate componentwise: $\mathbf{v} = \mathbf{r}'$ and $\mathbf{a} = \mathbf{r}''$, and the speed is $\|\mathbf{v}\|$.

## Solution

$\mathbf{v}(t) = 3t^2\mathbf{i} + 36t(6t^2-5)^2\mathbf{j} + \mathbf{k}$ and $\mathbf{a}(t) = 6t\,\mathbf{i} + \left[36(6t^2-5)^2 + 864t^2(6t^2-5)\right]\mathbf{j}$. At $t = 1$:

$$\mathbf{v}(1) = 3\mathbf{i} + 36\mathbf{j} + \mathbf{k}, \qquad \mathbf{a}(1) = 6\mathbf{i} + 900\mathbf{j}, \qquad s(1) = \sqrt{9 + 1296 + 1} = \sqrt{1306}.$$