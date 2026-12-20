---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q443"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 30
question_label: "11.4 Exercise 30"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q443.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 587)"
rubric_files: []
has_diagram: false
---

## Problem

30. Find the volume of the tetrahedron with vertices $(-1, 2, 3)$, $(4, -1, 2)$, $(5, 6, 3)$, and $(1, 1, -2)$ (see Problem 29).

## Hint

The edges from one vertex are the differences of the other vertices with it.

## Solution

From $(-1,2,3)$:

$$\mathbf{a} = \langle 5, -3, -1\rangle, \qquad \mathbf{b} = \langle 6, 4, 0\rangle, \qquad \mathbf{c} = \langle 2, -1, -5\rangle.$$

$$\mathbf{b}\times\mathbf{c} = \langle -20, 30, -14\rangle, \qquad \mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}) = -100 - 90 + 14 = -176.$$

$$V = \frac{|{-176}|}{6} = \frac{88}{3}.$$