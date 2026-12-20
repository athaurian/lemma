---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q066"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 34
question_label: "11.7 Exercise 34"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q066.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 610 / book p. 601)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-34, find the curvature $\kappa$, the unit tangent vector $\mathbf{T}$, the unit normal vector $\mathbf{N}$, and the binormal vector $\mathbf{B}$ at $t = t_1$.

$$x = \ln t, \quad y = 3t, \quad z = t^2, \quad t_1 = 2$$

## Hint

$\mathbf{v} = (1/t, 3, 2t)$ and $\mathbf{a} = (-1/t^2, 0, 2)$.

## Solution

At $t_1 = 2$:

$$\mathbf{v} = \left(\tfrac{1}{2}, 3, 4\right), \quad |\mathbf{v}| = \tfrac{\sqrt{101}}{2}, \quad \mathbf{a} = \left(-\tfrac{1}{4}, 0, 2\right), \quad \mathbf{v}\times\mathbf{a} = \left(6, -2, \tfrac{3}{4}\right).$$

Since $|\mathbf{v}\times\mathbf{a}| = \tfrac{\sqrt{649}}{4}$,

$$\kappa = \frac{\sqrt{649}/4}{(\sqrt{101}/2)^3} = \frac{2\sqrt{649}}{101\sqrt{101}}, \qquad \mathbf{T} = \frac{1}{\sqrt{101}}(\mathbf{i}+6\mathbf{j}+8\mathbf{k}),$$

$$\mathbf{B} = \frac{1}{\sqrt{649}}(24\mathbf{i}-8\mathbf{j}+3\mathbf{k}), \qquad \mathbf{N} = \mathbf{B}\times\mathbf{T} = \frac{1}{\sqrt{65549}}(-82\mathbf{i}-189\mathbf{j}+152\mathbf{k}).$$
