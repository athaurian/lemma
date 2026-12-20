---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q108"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 108
question_label: "12.8 Exercise 8"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q108.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-10, find all critical points. Indicate whether each such point gives a local maximum or a local minimum, or whether it is a saddle point. Hint: Use Theorem C.

8. $f(x,y)=e^{-(x^{2}+y^{2}-4y)}$

## Hint

The exponential is never zero, so the critical point comes from the exponent $-x^{2}-y^{2}+4y$. The chain rule keeps a positive factor $e^{-x^{2}-y^{2}+4y}$ in every derivative.

## Solution

Write $f=e^{-x^{2}-y^{2}+4y}$. Then
$$f_x=-2x\,e^{-x^{2}-y^{2}+4y},\qquad f_y=(-2y+4)\,e^{-x^{2}-y^{2}+4y},$$
so $x=0$ and $y=2$. The only critical point is $(0,2)$.

The second partials are
$$f_{xx}=(4x^{2}-2)e^{-x^{2}-y^{2}+4y},\quad f_{yy}=(4(y-2)^{2}-2)e^{-x^{2}-y^{2}+4y},\quad f_{xy}=4xy\,e^{-x^{2}-y^{2}+4y}.$$
At $(0,2)$, where the exponent equals $4$, we get $f_{xx}=-2e^{4}$, $f_{yy}=-2e^{4}$ and $f_{xy}=0$, so
$$D=4e^{8}>0.$$
Since $D>0$ and $f_{xx}<0$, the point $(0,2)$ gives a **local maximum**, with value $f(0,2)=e^{4}$.
