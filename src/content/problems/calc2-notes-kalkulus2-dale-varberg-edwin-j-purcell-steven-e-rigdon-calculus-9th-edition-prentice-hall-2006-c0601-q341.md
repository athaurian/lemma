---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q341"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps121"
question_number: 44
question_label: "12.1 Exercise 44"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q341.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 633 / book p. 624)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For each of the functions in Problems 43-46, draw the graph and the corresponding contour plot.

$$f(x,y) = \frac{\sin(x^2+y^2)}{x^2+y^2}, \quad f(0,0) = 1, \quad -2 \le x \le 2, \quad -2 \le y \le 2$$

## Hint

The function depends only on $r^2 = x^2+y^2$. Compare with $\sin u/u$.

## Solution

With $u = x^2+y^2$, $f = \frac{\sin u}{u}$ for $u > 0$ and $f(0,0) = 1 = \lim_{u\to 0}\frac{\sin u}{u}$. The graph is a surface of revolution with a central peak 1, decaying ripples (rings) as $r$ grows, and the contour plot consists of concentric circles $x^2+y^2 = \text{const}$.
