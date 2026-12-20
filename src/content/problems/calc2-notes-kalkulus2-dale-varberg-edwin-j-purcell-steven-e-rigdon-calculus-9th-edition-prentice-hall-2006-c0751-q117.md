---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q117"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 24
question_label: "14.6 Exercise 24"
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

Establish Green's Second Identity:
$$\iint_{\partial S} \left(f\,D_{\mathbf{n}}g - g\,D_{\mathbf{n}}f\right)dS = \iiint_S \left(f\,\nabla^2 g - g\,\nabla^2 f\right)dV$$

## Hint

Write Green's First Identity for the pair $(f, g)$ and for the pair $(g, f)$, then subtract.

## Solution

Green's First Identity (Problem 23) gives
$$\iint_{\partial S} f\,D_{\mathbf{n}}g\,dS = \iiint_S \left(f\nabla^2 g + \nabla f\cdot\nabla g\right)dV.$$
Interchanging $f$ and $g$,
$$\iint_{\partial S} g\,D_{\mathbf{n}}f\,dS = \iiint_S \left(g\nabla^2 f + \nabla g\cdot\nabla f\right)dV.$$
Subtracting the second from the first, the terms $\nabla f\cdot\nabla g$ cancel, leaving
$$\iint_{\partial S} \left(f\,D_{\mathbf{n}}g - g\,D_{\mathbf{n}}f\right)dS = \iiint_S \left(f\nabla^2 g - g\nabla^2 f\right)dV.$$
