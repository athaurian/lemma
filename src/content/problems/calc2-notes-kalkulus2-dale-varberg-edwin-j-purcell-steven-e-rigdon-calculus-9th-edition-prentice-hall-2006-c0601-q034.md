---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q034"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 2
question_label: "11.7 Exercise 2"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q034.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, sketch the curve over the indicated domain for $t$. Find $\mathbf{v}$, $\mathbf{a}$, $\mathbf{T}$, and $\kappa$ at the point where $t = t_1$.

$$\mathbf{r}(t) = t^2\,\mathbf{i} + (2t+1)\,\mathbf{j}, \quad 0 \le t \le 2, \quad t_1 = 1$$

## Hint

Compute the derivatives, then evaluate the curvature formula $\kappa = |\mathbf{v}\times\mathbf{a}|/|\mathbf{v}|^3$.

## Solution

$\mathbf{v} = 2t\,\mathbf{i} + 2\,\mathbf{j}$ and $\mathbf{a} = 2\,\mathbf{i}$. At $t_1 = 1$:

$$\mathbf{v} = (2,2), \qquad \mathbf{a} = (2,0), \qquad |\mathbf{v}| = 2\sqrt{2}.$$

The cross product has magnitude $|2\cdot 0 - 2\cdot 2| = 4$, so

$$\mathbf{T} = \frac{1}{\sqrt{2}}(\mathbf{i}+\mathbf{j}), \qquad \kappa = \frac{4}{(2\sqrt{2})^3} = \frac{1}{4\sqrt{2}} = \frac{\sqrt{2}}{8}.$$
