---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q075"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 43
question_label: "11.7 Exercise 43"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q075.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 41-52, find the tangential and normal components ($a_T$ and $a_N$) of the acceleration vector at $t$. Then evaluate at $t = t_1$. See Examples 7 and 8.

$$\mathbf{r}(t) = (2t+1)\,\mathbf{i} + (t^2-2)\,\mathbf{j}, \quad t_1 = -1$$

## Hint

$\mathbf{v} = (2,2t)$ and $\mathbf{a} = (0,2)$.

## Solution

$\mathbf{v} = (2,2t)$, $\mathbf{a} = (0,2)$, $|\mathbf{v}| = 2\sqrt{1+t^2}$. Then

$$a_T = \frac{4t}{2\sqrt{1+t^2}} = \frac{2t}{\sqrt{1+t^2}}, \qquad a_N = \frac{|2\cdot 2 - 2t\cdot 0|}{2\sqrt{1+t^2}} = \frac{2}{\sqrt{1+t^2}}.$$

At $t_1 = -1$: $a_T = -\sqrt{2}$ and $a_N = \sqrt{2}$.
