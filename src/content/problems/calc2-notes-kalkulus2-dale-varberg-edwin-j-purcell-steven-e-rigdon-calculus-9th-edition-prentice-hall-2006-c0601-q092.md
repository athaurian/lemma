---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q092"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 60
question_label: "11.7 Exercise 60"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q092.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

An object moves along the parabola $y = x^2$ with constant speed of 4. Express $\mathbf{a}$ at the point $(x,x^2)$ in terms of $\mathbf{T}$ and $\mathbf{N}$.

## Hint

Constant speed means $a_T = 0$, and $a_N = \kappa v^2$.

## Solution

The speed is constant, so $a_T = \dfrac{d}{dt}|\mathbf{v}| = 0$. For $y = x^2$, $y' = 2x$ and $y'' = 2$, so

$$\kappa = \frac{2}{(1+4x^2)^{3/2}}.$$

Hence

$$\mathbf{a} = a_N\mathbf{N} = \kappa v^2\,\mathbf{N} = \frac{2}{(1+4x^2)^{3/2}}\cdot 16\,\mathbf{N} = \frac{32}{(1+4x^2)^{3/2}}\,\mathbf{N}.$$
