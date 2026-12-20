---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q735
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 35
question_label: '35'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q735.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 143 / book p. 134)"
has_diagram: false
---

## Problem

35. Sketch the graph of the circle $x^2 + 4x + y^2 + 3 = 0$ and then find equations of the two tangent lines that pass through the origin.

## Hint

Complete the square to find the center and radius. A line through the origin is tangent when its distance from the center equals the radius, or when substituting it into the circle gives a double root.

## Solution

Complete the square:

$$x^2 + 4x + 4 + y^2 = 1 \iff (x + 2)^2 + y^2 = 1.$$

So the graph is the circle with center $(-2, 0)$ and radius $1$.

A line through the origin has equation $y = mx$. Substituting into the circle:

$$(x + 2)^2 + m^2x^2 = 1 \iff (1 + m^2)x^2 + 4x + 3 = 0.$$

Tangency means this quadratic has a double root, so its discriminant is zero:

$$16 - 12(1 + m^2) = 4 - 12m^2 = 0 \iff m^2 = \frac{1}{3} \iff m = \pm\frac{1}{\sqrt{3}}.$$

The two tangent lines are

$$y = \frac{x}{\sqrt{3}} \quad\text{and}\quad y = -\frac{x}{\sqrt{3}},$$

equivalently $x - \sqrt{3}y = 0$ and $x + \sqrt{3}y = 0$.
