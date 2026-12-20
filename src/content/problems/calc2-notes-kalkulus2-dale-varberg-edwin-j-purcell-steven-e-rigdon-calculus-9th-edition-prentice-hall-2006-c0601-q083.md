---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q083"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 51
question_label: "11.7 Exercise 51"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q083.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 41-52, find the tangential and normal components ($a_T$ and $a_N$) of the acceleration vector at $t$. Then evaluate at $t = t_1$. See Examples 7 and 8.

$$\mathbf{r}(t) = \left(t-\tfrac{1}{3}t^3\right)\mathbf{i} - \left(t+\tfrac{1}{3}t^3\right)\mathbf{j} + t\,\mathbf{k}, \quad t_1 = 3$$

## Hint

At $t=3$, $\mathbf{v} = (-8,-10,1)$ and $\mathbf{a} = (-6,-6,0)$.

## Solution

$\mathbf{v} = (1-t^2,\, -(1+t^2),\, 1)$ and $\mathbf{a} = (-2t,-2t,0)$. At $t_1 = 3$: $\mathbf{v} = (-8,-10,1)$, $|\mathbf{v}| = \sqrt{165}$, $\mathbf{a} = (-6,-6,0)$, $\mathbf{v}\cdot\mathbf{a} = 108$, $\mathbf{v}\times\mathbf{a} = (6,-6,-12)$ with magnitude $6\sqrt{6}$. Hence

$$a_T = \frac{108}{\sqrt{165}}, \qquad a_N = \frac{6\sqrt{6}}{\sqrt{165}} = \frac{6\sqrt{110}}{55}.$$

Check: $a_T^2+a_N^2 = \frac{11664+216}{165} = 72 = |\mathbf{a}|^2$.
