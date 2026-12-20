---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q303"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps131"
question_number: 303
question_label: "13.1 Exercise 31"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Use the two graphs in Figure 9 to approximate $\displaystyle\iint_{R}f(x,y)\,dA$, where $R=\{(x,y):0\le x\le 4,\ 0\le y\le 4\}$.

## Hint

Read the average height from the contour map, whose labels run from $20$ to $46$ at intervals of $2$, and multiply by the area $16$.

## Solution

The surface graph shows $z$ ranging from about $20$ at $(0,0)$ to about $46$ at $(4,4)$, and the contour map shows nearly concentric arcs with labels $20,22,\dots,46$, closer together near $(4,4)$ where the surface is steeper.

The average level over the square is about the middle of the range, roughly $32$ (the contours at level $32$ cover a large part of the square, and the high values occupy a small corner). Hence
$$\iint_{R}f(x,y)\,dA\approx 32\cdot 16\approx 510.$$
The estimate is only as good as the reading of the contour map, and a reasonable range is $480$ to $540$.
