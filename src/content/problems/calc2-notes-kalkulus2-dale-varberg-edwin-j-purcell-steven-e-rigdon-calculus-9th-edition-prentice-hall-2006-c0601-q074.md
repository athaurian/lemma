---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q074"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 42
question_label: "11.7 Exercise 42"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q074.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 41-52, find the tangential and normal components ($a_T$ and $a_N$) of the acceleration vector at $t$. Then evaluate at $t = t_1$. See Examples 7 and 8.

$$\mathbf{r}(t) = t^2\,\mathbf{i} + t\,\mathbf{j}, \quad t_1 = 1$$

## Hint

Compute $\mathbf{v} = (2t,1)$ and $\mathbf{a} = (2,0)$.

## Solution

$\mathbf{v} = (2t,1)$, $\mathbf{a} = (2,0)$, $|\mathbf{v}| = \sqrt{4t^2+1}$. Hence

$$a_T = \frac{4t}{\sqrt{4t^2+1}}, \qquad a_N = \frac{|2t\cdot 0 - 1\cdot 2|}{\sqrt{4t^2+1}} = \frac{2}{\sqrt{4t^2+1}}.$$

At $t_1 = 1$: $a_T = \frac{4}{\sqrt{5}}$ and $a_N = \frac{2}{\sqrt{5}}$.
