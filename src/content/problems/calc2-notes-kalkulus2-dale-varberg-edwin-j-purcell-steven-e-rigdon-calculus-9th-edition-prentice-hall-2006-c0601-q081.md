---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q081"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 49
question_label: "11.7 Exercise 49"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q081.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 41-52, find the tangential and normal components ($a_T$ and $a_N$) of the acceleration vector at $t$. Then evaluate at $t = t_1$. See Examples 7 and 8.

$$x = e^{-t}, \quad y = 2t, \quad z = e^t, \quad t_1 = 0$$

## Hint

At $t=0$, $\mathbf{v} = (-1,2,1)$ and $\mathbf{a} = (1,0,1)$.

## Solution

$\mathbf{v} = (-e^{-t}, 2, e^t)$ and $\mathbf{a} = (e^{-t}, 0, e^t)$. At $t_1 = 0$: $\mathbf{v} = (-1,2,1)$, $|\mathbf{v}| = \sqrt{6}$, $\mathbf{a} = (1,0,1)$, and $\mathbf{v}\cdot\mathbf{a} = 0$, $\mathbf{v}\times\mathbf{a} = (2,2,-2)$ with magnitude $2\sqrt{3}$. Hence

$$a_T = 0, \qquad a_N = \frac{2\sqrt{3}}{\sqrt{6}} = \sqrt{2}.$$
