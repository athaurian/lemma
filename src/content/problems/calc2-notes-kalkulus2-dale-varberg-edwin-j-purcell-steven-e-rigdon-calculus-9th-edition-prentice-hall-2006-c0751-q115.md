---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q115"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 22
question_label: "14.6 Exercise 22"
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

Suppose that $\nabla^2 f$ is identically zero in a region $S$. Show that
$$\iint_{\partial S} f\,D_{\mathbf{n}}f\,dS = \iiint_S \|\nabla f\|^2\,dV$$

## Hint

Apply Green's First Identity (Problem 23) with $g = f$.

## Solution

By Green's First Identity (Problem 23) with $g = f$,
$$\iint_{\partial S} f\,D_{\mathbf{n}}f\,dS = \iiint_S \left(f\nabla^2 f + \nabla f\cdot\nabla f\right)dV.$$
Since $\nabla^2 f = 0$ in $S$, this reduces to
$$\iint_{\partial S} f\,D_{\mathbf{n}}f\,dS = \iiint_S \|\nabla f\|^2\,dV.$$
