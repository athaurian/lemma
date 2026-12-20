---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q106"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 106
question_label: "12.8 Exercise 6"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q106.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-10, find all critical points. Indicate whether each such point gives a local maximum or a local minimum, or whether it is a saddle point. Hint: Use Theorem C.

6. $f(x,y)=x^{3}+y^{3}-6xy$

## Hint

The equations $y=x^{2}/2$ and $y^{2}=2x$ combine to $x^{4}=8x$. Evaluate $D=36xy-36$ at each critical point.

## Solution

$f_x=3x^{2}-6y$ and $f_y=3y^{2}-6x$. From $f_x=0$ we get $y=x^{2}/2$, and $f_y=0$ then gives
$$\frac{x^{4}}{4}=2x \quad\Longrightarrow\quad x(x^{3}-8)=0,$$
so $x=0$ or $x=2$. The critical points are $(0,0)$ and $(2,2)$.

The second partials are $f_{xx}=6x$, $f_{yy}=6y$, $f_{xy}=-6$, so
$$D=36xy-36.$$
- At $(0,0)$: $D=-36<0$, a **saddle point**.
- At $(2,2)$: $D=108>0$ and $f_{xx}=12>0$, a **local minimum**, with value $f(2,2)=8+8-24=-8$.
