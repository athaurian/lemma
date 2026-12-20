---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q076"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 44
question_label: "11.7 Exercise 44"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q076.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 41-52, find the tangential and normal components ($a_T$ and $a_N$) of the acceleration vector at $t$. Then evaluate at $t = t_1$. See Examples 7 and 8.

$$\mathbf{r}(t) = a\cos t\,\mathbf{i} + a\sin t\,\mathbf{j}, \quad t_1 = \pi/6$$

## Hint

Uniform circular motion: the speed is constant, so $a_T = 0$.

## Solution

$\mathbf{v} = (-a\sin t, a\cos t)$ and $\mathbf{a} = (-a\cos t, -a\sin t)$, with $|\mathbf{v}| = a$. Since $\mathbf{v}\cdot\mathbf{a} = a^2\sin t\cos t - a^2\cos t\sin t = 0$,

$$a_T = 0, \qquad a_N = \frac{|\mathbf{v}\times\mathbf{a}|}{|\mathbf{v}|} = \frac{a^2}{a} = a.$$

At $t_1 = \pi/6$ both values are unchanged: $a_T = 0$, $a_N = a$.
