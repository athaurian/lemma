---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q037"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps105"
question_number: 45
question_label: "10.5 Exercise 45"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 551)"
rubric_files: []
has_diagram: false
---

## Problem

45. In order to graph a polar equation such as $r = f(t)$ using a parametric equation grapher, you must replace this equation by $x = f(t)\cos t$ and $y = f(t)\sin t$. These equations can be obtained by multiplying $r = f(t)$ by $\cos t$ and $\sin t$, respectively. Confirm the discussions of conics in the text by graphing $r = 4e/(1 + e\cos t)$ for $e = 0.1, 0.5, 0.9, 1, 1.1$ and $1.3$ on $[-\pi, \pi]$.

## Hint

Graph $x(t) = \dfrac{4e\cos t}{1 + e\cos t}$ and $y(t) = \dfrac{4e\sin t}{1 + e\cos t}$ and compare the eccentricity with the conic type.

## Solution

For $e = 0.1, 0.5, 0.9$ the graph is an ellipse with the pole as one focus, becoming more elongated as $e$ grows. At $e = 1$ it is the parabola $r = 4/(1 + \cos t)$. For $e = 1.1$ and $1.3$ it is a hyperbola: the denominator $1 + e\cos t$ vanishes at $t = \pm\arccos(-1/e)$, so the branch through the focus has asymptotes at those directions, and the plotted curve also shows the second branch as $r$ changes sign. Thus $0 \le e < 1$ gives an ellipse, $e = 1$ a parabola, and $e > 1$ a hyperbola.