---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q082"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 50
question_label: "11.7 Exercise 50"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q082.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 41-52, find the tangential and normal components ($a_T$ and $a_N$) of the acceleration vector at $t$. Then evaluate at $t = t_1$. See Examples 7 and 8.

$$\mathbf{r}(t) = (t-2)^2\,\mathbf{i} - t^2\,\mathbf{j} + t\,\mathbf{k}, \quad t_1 = 2$$

## Hint

At $t=2$, $\mathbf{v} = (0,-4,1)$ and $\mathbf{a} = (2,-2,0)$.

## Solution

$\mathbf{v} = (2(t-2), -2t, 1)$ and $\mathbf{a} = (2,-2,0)$. At $t_1 = 2$: $\mathbf{v} = (0,-4,1)$, $|\mathbf{v}| = \sqrt{17}$, $\mathbf{a} = (2,-2,0)$, $\mathbf{v}\cdot\mathbf{a} = 8$, $\mathbf{v}\times\mathbf{a} = (2,2,8)$ with magnitude $6\sqrt{2}$. Hence

$$a_T = \frac{8}{\sqrt{17}}, \qquad a_N = \frac{6\sqrt{2}}{\sqrt{17}}.$$
