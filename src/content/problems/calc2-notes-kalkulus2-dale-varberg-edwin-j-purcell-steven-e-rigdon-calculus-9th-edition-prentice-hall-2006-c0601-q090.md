---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q090"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 58
question_label: "11.7 Exercise 58"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

An object moves along the curve $y = \sin 2x$. Without doing any calculating, decide where $a_N = 0$.

## Hint

$a_N = \kappa v^2$, and curvature vanishes at inflection points.

## Solution

$a_N = \kappa(ds/dt)^2$, so $a_N = 0$ where the curvature vanishes. The curvature of a graph is zero at its inflection points, and $y = \sin 2x$ changes concavity exactly where $y'' = -4\sin 2x$ changes sign, that is where $\sin 2x = 0$. These are the points $x = \dfrac{k\pi}{2}$ (with $y = 0$), where the curve crosses its axis of symmetry and is locally straight. Hence $a_N = 0$ at $x = \dfrac{k\pi}{2}$ for every integer $k$.
