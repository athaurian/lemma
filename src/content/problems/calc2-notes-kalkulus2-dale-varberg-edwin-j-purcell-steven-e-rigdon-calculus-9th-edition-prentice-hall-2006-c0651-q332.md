---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q332"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 332
question_label: "13.2 Exercise 29"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q332.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 693)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 29-32, find the volume of the given solid. First, sketch the solid; then estimate its volume; finally, determine its exact volume.

29. Solid under the plane $z=x+y+1$ over $R=\{(x,y):0\le x\le 1,\ 1\le y\le 3\}$

## Hint

The top is a plane, so the average height over the rectangle is the height at its center.

## Solution

The solid is a slanted prism: its base is the rectangle $R$ (area $2$) and its top is the plane $z=x+y+1$.

Estimate: at the corners of $R$ the height is $2$, $3$, $4$, and $5$, with average $3.5$, so the volume is about $3.5\cdot 2 = 7$.

Exact: the average of a linear function over a rectangle is its value at the center $\left(\frac{1}{2},2\right)$, namely $\frac{1}{2}+2+1=\frac{7}{2}$, so the exact volume is $\frac{7}{2}\cdot 2=7$. Directly,
$$\int_1^3\int_0^1 (x+y+1)\,dx\,dy = \int_1^3 \left(y+\frac{3}{2}\right)dy = \left[\frac{y^2}{2}+\frac{3y}{2}\right]_1^3 = 9-2 = 7.$$
