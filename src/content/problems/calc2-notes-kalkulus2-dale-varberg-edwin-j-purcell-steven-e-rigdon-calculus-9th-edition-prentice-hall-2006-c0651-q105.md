---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q105"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 105
question_label: "12.8 Exercise 5"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q105.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-10, find all critical points. Indicate whether each such point gives a local maximum or a local minimum, or whether it is a saddle point. Hint: Use Theorem C.

5. $f(x,y)=xy$

## Hint

Both first partials equal zero only at the origin, and the function changes sign along the axes there.

## Solution

$f_x=y$ and $f_y=x$, so the only critical point is $(0,0)$.

The second partials are $f_{xx}=0$, $f_{yy}=0$ and $f_{xy}=1$, so
$$D=0\cdot 0-1^{2}=-1<0.$$
Therefore $(0,0)$ is a **saddle point**. This is visible from $f(x,0)=0$ and $f(x,x)=x^{2}>0$ for $x\ne 0$ while $f(x,-x)=-x^{2}<0$.
