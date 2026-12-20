---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q342"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps121"
question_number: 45
question_label: "12.1 Exercise 45"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q342.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 633 / book p. 624)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For each of the functions in Problems 43-46, draw the graph and the corresponding contour plot.

$$f(x,y) = (2x-y^2)\exp(-x^2-y^2), \quad -2 \le x \le 2, \quad -2 \le y \le 2$$

## Hint

The exponential makes the surface decay away from the origin. The factor $2x-y^2$ changes sign across the parabola $2x = y^2$.

## Solution

The factor $e^{-x^2-y^2}$ confines the interesting part of the surface to a disc around the origin, and the factor $2x-y^2$ is positive to the right of the parabola $2x = y^2$ and negative to its left. The graph therefore has a positive ridge, a negative valley, and flat regions far out. In the contour plot, $f = 0$ on the parabola $2x = y^2$, with closed contour loops on either side of it.
