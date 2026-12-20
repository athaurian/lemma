---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q116"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 23
question_label: "14.6 Exercise 23"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

Establish Green's First Identity
$$\iint_{\partial S} f\,D_{\mathbf{n}}g\,dS = \iiint_S \left(f\,\nabla^2 g + \nabla f\cdot\nabla g\right)dV$$
by applying Gauss's Divergence Theorem to $\mathbf{F} = f\nabla g$.

## Hint

Compute $\operatorname{div}(f\nabla g)$ with the product rule.

## Solution

Let $\mathbf{F} = f\nabla g$. Then $\mathbf{F}\cdot\mathbf{n} = f(\nabla g\cdot\mathbf{n}) = f D_{\mathbf{n}}g$, and
$$\operatorname{div}\mathbf{F} = \nabla f\cdot\nabla g + f\operatorname{div}(\nabla g) = \nabla f\cdot\nabla g + f\nabla^2 g.$$
Gauss's Theorem gives
$$\iint_{\partial S} f\,D_{\mathbf{n}}g\,dS = \iiint_S \left(f\nabla^2 g + \nabla f\cdot\nabla g\right)dV.$$
