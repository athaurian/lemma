---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q036"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 4
question_label: "11.7 Exercise 4"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q036.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, sketch the curve over the indicated domain for $t$. Find $\mathbf{v}$, $\mathbf{a}$, $\mathbf{T}$, and $\kappa$ at the point where $t = t_1$.

$$\mathbf{r}(t) = 5\cos t\,\mathbf{i} + 2t\,\mathbf{j} + 5\sin t\,\mathbf{k}, \quad 0 \le t \le 4\pi, \quad t_1 = \pi$$

## Hint

Evaluate the derivatives at $t=\pi$, then use $\kappa = |\mathbf{v}\times\mathbf{a}|/|\mathbf{v}|^3$.

## Solution

$\mathbf{v} = (-5\sin t,2,5\cos t)$ and $\mathbf{a} = (-5\cos t,0,-5\sin t)$. At $t_1 = \pi$:

$$\mathbf{v} = (0,2,-5), \quad \mathbf{a} = (5,0,0), \quad \mathbf{v}\times\mathbf{a} = (0,-25,-10).$$

Thus $|\mathbf{v}| = \sqrt{29}$, $|\mathbf{v}\times\mathbf{a}| = 5\sqrt{29}$, $\mathbf{T} = \frac{1}{\sqrt{29}}(2\mathbf{j}-5\mathbf{k})$ and

$$\kappa = \frac{5\sqrt{29}}{29\sqrt{29}} = \frac{5}{29}.$$
