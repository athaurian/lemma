---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q114"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 21
question_label: "14.6 Exercise 21"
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

We have defined the Laplacian of a scalar field by
$$\nabla^2 f = \frac{\partial^2 f}{\partial x^2} + \frac{\partial^2 f}{\partial y^2} + \frac{\partial^2 f}{\partial z^2}$$
Show that if $D_{\mathbf{n}}f$ is the directional derivative in the direction of the unit normal vector $\mathbf{n}$, then
$$\iint_{\partial S} D_{\mathbf{n}}f\,dS = \iiint_S \nabla^2 f\,dV$$

## Hint

$D_{\mathbf{n}}f = \nabla f\cdot\mathbf{n}$, and $\operatorname{div}(\nabla f) = \nabla^2 f$.

## Solution

Since $D_{\mathbf{n}}f = \nabla f\cdot\mathbf{n}$, Gauss's Theorem applied to $\mathbf{F} = \nabla f$ gives
$$\iint_{\partial S} D_{\mathbf{n}}f\,dS = \iint_{\partial S}\nabla f\cdot\mathbf{n}\,dS = \iiint_S \operatorname{div}(\nabla f)\,dV = \iiint_S \nabla^2 f\,dV.$$
