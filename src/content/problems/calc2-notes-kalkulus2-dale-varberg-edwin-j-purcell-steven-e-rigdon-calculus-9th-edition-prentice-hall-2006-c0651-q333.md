---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q333"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 333
question_label: "13.2 Exercise 30"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q333.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 693)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 29-32, find the volume of the given solid. First, sketch the solid; then estimate its volume; finally, determine its exact volume.

30. Solid under the plane $z=2x+3y$ and over $R=\{(x,y):1\le x\le 2,\ 0\le y\le 4\}$

## Hint

The top is a plane, so the average height over the rectangle is the height at its center.

## Solution

The solid is a slanted prism with base $R$ (area $4$) and top the plane $z=2x+3y$.

Estimate: at the corners of $R$ the height is $2$, $4$, $14$, and $16$, with average $9$, so the volume is about $9\cdot 4=36$.

Exact: at the center $\left(\frac{3}{2},2\right)$ of $R$ the height is $3+6=9$, so the exact volume is $9\cdot 4=36$. Directly,
$$\int_0^4\int_1^2 (2x+3y)\,dx\,dy = \int_0^4 (3+3y)\,dy = \Big[3y+\frac{3y^2}{2}\Big]_0^4 = 12+24 = 36.$$
