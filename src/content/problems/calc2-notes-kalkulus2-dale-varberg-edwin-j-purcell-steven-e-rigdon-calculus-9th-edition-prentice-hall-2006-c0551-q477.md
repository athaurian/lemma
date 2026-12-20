---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q477"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 24
question_label: "11.5 Exercise 24"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q477.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 596)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-30, find the velocity $\mathbf{v}$, acceleration $\mathbf{a}$, and speed $s$ at the indicated time $t = t_1$.

24. $\mathbf{r}(t) = \int_1^t\left[x^2\mathbf{i} + 5(x - 1)^3\mathbf{j} + (\sin \pi x)\mathbf{k}\right]dx$; $t_1 = 2$

## Hint

Use the Fundamental Theorem of Calculus to differentiate the integral.

## Solution

$$\mathbf{v}(t) = t^2\mathbf{i} + 5(t - 1)^3\mathbf{j} + (\sin \pi t)\mathbf{k}, \qquad \mathbf{a}(t) = 2t\,\mathbf{i} + 15(t - 1)^2\mathbf{j} + \pi\cos(\pi t)\mathbf{k}.$$

At $t = 2$:

$$\mathbf{v}(2) = 4\mathbf{i} + 5\mathbf{j}, \qquad \mathbf{a}(2) = 4\mathbf{i} + 15\mathbf{j} + \pi\mathbf{k}, \qquad s(2) = \sqrt{16 + 25} = \sqrt{41}.