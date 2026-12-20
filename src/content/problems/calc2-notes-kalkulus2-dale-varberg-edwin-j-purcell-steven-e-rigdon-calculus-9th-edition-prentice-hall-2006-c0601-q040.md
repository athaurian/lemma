---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q040"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 8
question_label: "11.7 Exercise 8"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q040.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-14, find the unit tangent vector $\mathbf{T}(t)$ and the curvature $\kappa(t)$ at the point where $t = t_1$. For calculating $\kappa$, we suggest using Theorem A, as in Example 5.

$$\mathbf{r}(t) = \tfrac{1}{3}t^3\,\mathbf{i} + \tfrac{1}{2}t^2\,\mathbf{j}, \quad t_1 = 1$$

## Hint

Differentiate twice and evaluate at $t=1$.

## Solution

$\mathbf{r}' = (t^2,t)$ and $\mathbf{r}'' = (2t,1)$. At $t_1 = 1$: $\mathbf{r}' = (1,1)$, $\mathbf{r}'' = (2,1)$. Hence

$$\mathbf{T} = \frac{1}{\sqrt{2}}(\mathbf{i}+\mathbf{j}), \qquad \kappa = \frac{|1\cdot 1 - 1\cdot 2|}{(\sqrt{2})^3} = \frac{1}{2\sqrt{2}} = \frac{\sqrt{2}}{4}.$$
