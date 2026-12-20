---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q102"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 102
question_label: "12.8 Exercise 2"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q102.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-10, find all critical points. Indicate whether each such point gives a local maximum or a local minimum, or whether it is a saddle point. Hint: Use Theorem C.

2. $f(x,y)=x^{2}+4y^{2}-2x+8y-1$

## Hint

Solve $f_x=f_y=0$ for the critical point, then evaluate $D=f_{xx}f_{yy}-f_{xy}^{2}$ and $f_{xx}$ there.

## Solution

$f_x=2x-2$ and $f_y=8y+8$, so $x=1$ and $y=-1$. The only critical point is $(1,-1)$.

The second partials are $f_{xx}=2$, $f_{yy}=8$, $f_{xy}=0$, so
$$D=2\cdot 8-0=16>0.$$
Since $D>0$ and $f_{xx}=2>0$, the point $(1,-1)$ gives a **local minimum**, with value
$$f(1,-1)=1+4-2-8-1=-6.$$
