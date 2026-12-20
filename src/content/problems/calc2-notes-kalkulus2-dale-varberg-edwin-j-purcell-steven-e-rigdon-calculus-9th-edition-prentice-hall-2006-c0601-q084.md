---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q084"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 52
question_label: "11.7 Exercise 52"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q084.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 41-52, find the tangential and normal components ($a_T$ and $a_N$) of the acceleration vector at $t$. Then evaluate at $t = t_1$. See Examples 7 and 8.

$$\mathbf{r}(t) = t\,\mathbf{i} + \tfrac{1}{3}t^3\,\mathbf{j} + t^{-1}\,\mathbf{k}, \quad t > 0, \quad t_1 = 1$$

## Hint

At $t=1$, $\mathbf{v} = (1,1,-1)$ and $\mathbf{a} = (0,2,2)$.

## Solution

$\mathbf{v} = (1, t^2, -t^{-2})$ and $\mathbf{a} = (0, 2t, 2t^{-3})$. At $t_1 = 1$: $\mathbf{v} = (1,1,-1)$, $|\mathbf{v}| = \sqrt{3}$, $\mathbf{a} = (0,2,2)$, $\mathbf{v}\cdot\mathbf{a} = 0$, $\mathbf{v}\times\mathbf{a} = (4,-2,2)$ with magnitude $2\sqrt{6}$. Hence

$$a_T = 0, \qquad a_N = \frac{2\sqrt{6}}{\sqrt{3}} = 2\sqrt{2}.$$
