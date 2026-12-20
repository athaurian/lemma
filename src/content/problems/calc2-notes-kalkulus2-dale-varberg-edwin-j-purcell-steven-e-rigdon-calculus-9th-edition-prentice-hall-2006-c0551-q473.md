---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q473"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 20
question_label: "11.5 Exercise 20"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q473.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 596)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-30, find the velocity $\mathbf{v}$, acceleration $\mathbf{a}$, and speed $s$ at the indicated time $t = t_1$.

20. $\mathbf{r}(t) = t\,\mathbf{i} + (t - 1)^2\,\mathbf{j} + (t - 3)^3\,\mathbf{k}$; $t_1 = 0$

## Hint

Differentiate componentwise: $\mathbf{v} = \mathbf{r}'$ and $\mathbf{a} = \mathbf{r}''$, and the speed is $\|\mathbf{v}\|$.

## Solution

$\mathbf{v}(t) = \mathbf{i} + 2(t-1)\mathbf{j} + 3(t-3)^2\mathbf{k}$ and $\mathbf{a}(t) = 2\mathbf{j} + 6(t-3)\mathbf{k}$. At $t = 0$:

$$\mathbf{v}(0) = \mathbf{i} - 2\mathbf{j} + 27\mathbf{k}, \qquad \mathbf{a}(0) = 2\mathbf{j} - 18\mathbf{k}, \qquad s(0) = \sqrt{1 + 4 + 729} = \sqrt{734}.$$