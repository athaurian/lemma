---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q265"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Chapter 11 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-review"
question_number: 29
question_label: "11.10 Sample Test 29"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q265.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 624 / book p. 615)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $\mathbf{r}(t) = t\,\mathbf{i}+t^2\,\mathbf{j}+t^3\,\mathbf{k}$ is the position vector for a moving particle at time $t$, find the tangential and normal components, $a_T$ and $a_N$, of the acceleration vector at $t = 1$.

## Hint

At $t=1$, $\mathbf{v} = (1,2,3)$ and $\mathbf{a} = (0,2,6)$.

## Solution

$\mathbf{v} = (1,2t,3t^2)$ and $\mathbf{a} = (0,2,6t)$, so at $t=1$: $\mathbf{v} = (1,2,3)$, $|\mathbf{v}| = \sqrt{14}$, $\mathbf{a} = (0,2,6)$. Then

$$a_T = \frac{\mathbf{v}\cdot\mathbf{a}}{|\mathbf{v}|} = \frac{4+18}{\sqrt{14}} = \frac{22}{\sqrt{14}} = \frac{11\sqrt{14}}{7},$$

and, since $\mathbf{v}\times\mathbf{a} = (6,-6,2)$ with magnitude $2\sqrt{19}$,

$$a_N = \frac{2\sqrt{19}}{\sqrt{14}} = \sqrt{\frac{38}{7}}.$$

Check: $a_T^2+a_N^2 = \frac{484}{14}+\frac{76}{14} = 40 = |\mathbf{a}|^2$.
