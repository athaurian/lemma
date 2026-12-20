---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q065"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 33
question_label: "11.7 Exercise 33"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q065.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-34, find the curvature $\kappa$, the unit tangent vector $\mathbf{T}$, the unit normal vector $\mathbf{N}$, and the binormal vector $\mathbf{B}$ at $t = t_1$.

$$\mathbf{r}(t) = e^{-2t}\,\mathbf{i} + e^{2t}\,\mathbf{j} + 2\sqrt{2}\,t\,\mathbf{k}, \quad t_1 = 0$$

## Hint

All derivatives are simple at $t=0$, where $\mathbf{v} = (-2,2,2\sqrt{2})$.

## Solution

$\mathbf{v} = (-2e^{-2t}, 2e^{2t}, 2\sqrt{2})$ and $\mathbf{a} = (4e^{-2t}, 4e^{2t}, 0)$, so at $t=0$:

$$\mathbf{v} = (-2,2,2\sqrt{2}), \quad |\mathbf{v}| = 4, \quad \mathbf{a} = (4,4,0), \quad \mathbf{v}\times\mathbf{a} = (-8\sqrt{2}, 8\sqrt{2}, -16).$$

Thus $|\mathbf{v}\times\mathbf{a}| = 16\sqrt{2}$ and

$$\kappa = \frac{16\sqrt{2}}{64} = \frac{\sqrt{2}}{4}, \qquad \mathbf{T} = \left(-\tfrac{1}{2}, \tfrac{1}{2}, \tfrac{\sqrt{2}}{2}\right),$$

$$\mathbf{B} = \left(-\tfrac{1}{2}, \tfrac{1}{2}, -\tfrac{1}{\sqrt{2}}\right), \qquad \mathbf{N} = \mathbf{B}\times\mathbf{T} = \left(\tfrac{\sqrt{2}}{2}, \tfrac{\sqrt{2}}{2}, 0\right).$$
