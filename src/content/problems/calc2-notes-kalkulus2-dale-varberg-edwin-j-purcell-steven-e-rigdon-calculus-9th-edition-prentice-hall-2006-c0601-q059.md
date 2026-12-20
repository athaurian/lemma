---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q059"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 27
question_label: "11.7 Exercise 27"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q059.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-34, find the curvature $\kappa$, the unit tangent vector $\mathbf{T}$, the unit normal vector $\mathbf{N}$, and the binormal vector $\mathbf{B}$ at $t = t_1$.

$$\mathbf{r}(t) = \tfrac{1}{2}t^2\,\mathbf{i} + t\,\mathbf{j} + \tfrac{1}{3}t^3\,\mathbf{k}, \quad t_1 = 2$$

## Hint

Compute $\mathbf{v}$ and $\mathbf{a}$ first, then apply the definitions of the Frenet frame and of curvature.

## Solution

$\mathbf{v} = (t,1,t^2)$ and $\mathbf{a} = (1,0,2t)$. At $t_1 = 2$:

$$\mathbf{v} = (2,1,4), \quad |\mathbf{v}| = \sqrt{21}, \quad \mathbf{a} = (1,0,4), \quad \mathbf{v}\times\mathbf{a} = (4,-4,-1), \quad |\mathbf{v}\times\mathbf{a}| = \sqrt{33}.$$

Hence

$$\kappa = \frac{\sqrt{33}}{21\sqrt{21}} = \frac{\sqrt{77}}{147}, \qquad \mathbf{T} = \frac{1}{\sqrt{21}}(2\mathbf{i}+\mathbf{j}+4\mathbf{k}),$$

$$\mathbf{B} = \frac{1}{\sqrt{33}}(4\mathbf{i}-4\mathbf{j}-\mathbf{k}), \qquad \mathbf{N} = \mathbf{B}\times\mathbf{T} = \frac{1}{\sqrt{77}}(-5\mathbf{i}-6\mathbf{j}+4\mathbf{k}).$$
