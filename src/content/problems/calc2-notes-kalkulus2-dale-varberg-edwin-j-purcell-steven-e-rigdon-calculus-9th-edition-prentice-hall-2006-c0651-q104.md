---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q104"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 104
question_label: "12.8 Exercise 4"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q104.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-10, find all critical points. Indicate whether each such point gives a local maximum or a local minimum, or whether it is a saddle point. Hint: Use Theorem C.

4. $f(x,y)=xy^{2}-6x^{2}-3y^{2}$

## Hint

$f_y$ factors, which produces three critical points. Evaluate $D=f_{xx}f_{yy}-f_{xy}^{2}$ separately at each one.

## Solution

$f_x=y^{2}-12x$ and $f_y=2xy-6y=2y(x-3)$.

- $y=0$ forces $x=0$, which makes $(0,0)$ critical.
- $x=3$ gives $y^{2}=36$, which makes $(3,6)$ and $(3,-6)$ critical.

The second partials are $f_{xx}=-12$, $f_{yy}=2x-6$ and $f_{xy}=2y$, which give
$$D=72-24x-4y^{2}.$$

- At $(0,0)$: $D=72>0$ and $f_{xx}=-12<0$, a **local maximum**.
- At $(3,\pm 6)$: $D=72-72-144=-144<0$, **saddle points**.
