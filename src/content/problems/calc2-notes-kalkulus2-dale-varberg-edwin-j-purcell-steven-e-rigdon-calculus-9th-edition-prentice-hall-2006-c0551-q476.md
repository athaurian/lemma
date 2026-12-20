---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q476"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps115"
question_number: 23
question_label: "11.5 Exercise 23"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q476.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 596)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-30, find the velocity $\mathbf{v}$, acceleration $\mathbf{a}$, and speed $s$ at the indicated time $t = t_1$.

23. $\mathbf{r}(t) = \mathbf{i} + \left(\int_0^t x^2\,dx\right)\mathbf{j} + t^{2/3}\mathbf{k}$; $t_1 = 2$

## Hint

Use the Fundamental Theorem of Calculus to differentiate the integral.

## Solution

$\mathbf{r}(t) = \mathbf{i} + \frac{t^3}{3}\mathbf{j} + t^{2/3}\mathbf{k}$, so

$$\mathbf{v}(t) = t^2\mathbf{j} + \frac23 t^{-1/3}\mathbf{k}, \qquad \mathbf{a}(t) = 2t\,\mathbf{j} - \frac29 t^{-4/3}\mathbf{k}.$$

At $t = 2$:

$$\mathbf{v}(2) = 4\mathbf{j} + \frac{2}{3\cdot 2^{1/3}}\mathbf{k}, \qquad \mathbf{a}(2) = 4\mathbf{j} - \frac{2}{9\cdot 2^{4/3}}\mathbf{k}, \qquad s(2) = \sqrt{16 + \frac49\cdot 2^{-2/3}}.