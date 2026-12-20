---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q079"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 47
question_label: "11.7 Exercise 47"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q079.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 41-52, find the tangential and normal components ($a_T$ and $a_N$) of the acceleration vector at $t$. Then evaluate at $t = t_1$. See Examples 7 and 8.

$$\mathbf{r}(t) = (t+1)\,\mathbf{i} + 3t\,\mathbf{j} + t^2\,\mathbf{k}, \quad t_1 = 1$$

## Hint

$\mathbf{v} = (1,3,2t)$ and $\mathbf{a} = (0,0,2)$.

## Solution

$|\mathbf{v}| = \sqrt{10+4t^2}$ and

$$a_T = \frac{\mathbf{v}\cdot\mathbf{a}}{|\mathbf{v}|} = \frac{4t}{\sqrt{10+4t^2}}, \qquad a_N = \frac{|\mathbf{v}\times\mathbf{a}|}{|\mathbf{v}|} = \frac{\sqrt{36+4}}{\sqrt{10+4t^2}} = \frac{2\sqrt{10}}{\sqrt{10+4t^2}},$$

since $\mathbf{v}\times\mathbf{a} = (6,-2,0)$. At $t_1 = 1$: $a_T = \frac{4}{\sqrt{14}}$ and $a_N = \frac{2\sqrt{10}}{\sqrt{14}} = \frac{2\sqrt{35}}{7}$.
