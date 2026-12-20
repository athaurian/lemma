---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q235"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 235
question_label: "Sample Test Problem 26"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q235.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

Find the extrema of $f(x,y)=x^{2}y-6y^{2}-3x^{2}$.

## Hint

Solve $f_x=2x(y-3)=0$ and $f_y=x^{2}-12y=0$, then apply the Second Partials Test.

## Solution

$$f_x=2xy-6x=2x(y-3),\qquad f_y=x^{2}-12y.$$
From $f_x=0$: $x=0$ or $y=3$. If $x=0$, then $f_y=0$ gives $y=0$. If $y=3$, then $x^{2}=36$, so $x=\pm 6$. The critical points are $(0,0)$, $(6,3)$, $(-6,3)$.

The second partials are $f_{xx}=2y-6$, $f_{yy}=-12$, $f_{xy}=2x$, so
$$D=(2y-6)(-12)-4x^{2}.$$
- At $(0,0)$: $D=72>0$ and $f_{xx}=-6<0$, so $f(0,0)=0$ is a local maximum.
- At $(\pm 6,3)$: $D=0-144<0$, so both are saddle points.

Thus the only extremum is the local maximum value $0$ at $(0,0)$.
