---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q451"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps124"
question_number: 23
question_label: "12.4 Exercise 23"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q451.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 650 / book p. 641)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Refer to Figure 1. Find the equation of the tangent plane to $z = -10\sqrt{|xy|}$ at $(1,-1)$. Recall: $d|x|/dx = |x|/x$ for $x \ne 0$.

## Hint

At $(1,-1)$, $|x| = 1$ and $|y| = 1$. Use $\frac{\partial}{\partial x}\sqrt{|xy|} = \frac{|y|}{2\sqrt{|xy|}}\cdot\frac{|x|}{x}$.

## Solution

At $(1,-1)$: $z = -10$. Since $\sqrt{|xy|} = \sqrt{|x||y|}$,

$$z_x = -10\cdot\frac{|y|}{2\sqrt{|xy|}}\cdot\frac{|x|}{x} = -5, \qquad z_y = -10\cdot\frac{|x|}{2\sqrt{|xy|}}\cdot\frac{|y|}{y} = 5.$$

The tangent plane is

$$z+10 = -5(x-1)+5(y+1),$$

that is

$$z = -5x+5y \quad \text{or} \quad 5x-5y+z = 0.$$
