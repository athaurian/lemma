---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q077"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 45
question_label: "11.7 Exercise 45"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q077.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 41-52, find the tangential and normal components ($a_T$ and $a_N$) of the acceleration vector at $t$. Then evaluate at $t = t_1$. See Examples 7 and 8.

$$\mathbf{r}(t) = a\cosh t\,\mathbf{i} + a\sinh t\,\mathbf{j}, \quad t_1 = \ln 3$$

## Hint

Use $\cosh(\ln 3) = \frac{5}{3}$ and $\sinh(\ln 3) = \frac{4}{3}$.

## Solution

$\mathbf{v} = (a\sinh t, a\cosh t)$ and $\mathbf{a} = (a\cosh t, a\sinh t)$, so $|\mathbf{v}| = a\sqrt{\sinh^2 t+\cosh^2 t}$. Then

$$a_T = \frac{\mathbf{v}\cdot\mathbf{a}}{|\mathbf{v}|} = \frac{2a\sinh t\cosh t}{\sqrt{\sinh^2 t+\cosh^2 t}}, \qquad a_N = \frac{|\mathbf{v}\times\mathbf{a}|}{|\mathbf{v}|} = \frac{a}{\sqrt{\sinh^2 t+\cosh^2 t}}.$$

At $t_1 = \ln 3$, $\sinh t = \frac{4}{3}$, $\cosh t = \frac{5}{3}$, so $\sqrt{\sinh^2 t+\cosh^2 t} = \frac{\sqrt{41}}{3}$ and

$$a_T = \frac{40a}{3\sqrt{41}}, \qquad a_N = \frac{3a}{\sqrt{41}}.$$
