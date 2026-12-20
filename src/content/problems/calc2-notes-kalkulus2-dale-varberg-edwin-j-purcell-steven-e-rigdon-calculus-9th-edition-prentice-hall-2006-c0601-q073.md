---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q073"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 41
question_label: "11.7 Exercise 41"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q073.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 41-52, find the tangential and normal components ($a_T$ and $a_N$) of the acceleration vector at $t$. Then evaluate at $t = t_1$. See Examples 7 and 8.

$$\mathbf{r}(t) = 3t\,\mathbf{i} + 3t^2\,\mathbf{j}, \quad t_1 = \tfrac{1}{3}$$

## Hint

$a_T = \frac{\mathbf{v}\cdot\mathbf{a}}{|\mathbf{v}|}$ and $a_N = \frac{|\mathbf{v}\times\mathbf{a}|}{|\mathbf{v}|}$.

## Solution

$\mathbf{v} = (3,6t)$ and $\mathbf{a} = (0,6)$, with $|\mathbf{v}| = 3\sqrt{1+4t^2}$. Then

$$a_T = \frac{\mathbf{v}\cdot\mathbf{a}}{|\mathbf{v}|} = \frac{36t}{3\sqrt{1+4t^2}} = \frac{12t}{\sqrt{1+4t^2}}, \qquad a_N = \frac{|\mathbf{v}\times\mathbf{a}|}{|\mathbf{v}|} = \frac{18}{3\sqrt{1+4t^2}} = \frac{6}{\sqrt{1+4t^2}}.$$

At $t_1 = \tfrac{1}{3}$, $\sqrt{1+4t^2} = \frac{\sqrt{13}}{3}$, so

$$a_T = \frac{12}{\sqrt{13}}, \qquad a_N = \frac{18}{\sqrt{13}}.$$
