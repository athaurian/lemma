---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q109"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 109
question_label: "12.8 Exercise 9"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q109.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-10, find all critical points. Indicate whether each such point gives a local maximum or a local minimum, or whether it is a saddle point. Hint: Use Theorem C.

9. $f(x,y)=\cos x+\cos y+\cos(x+y)$;

$0<x<\pi/2, 0<y<\pi/2$

## Hint

Subtracting the two equations $f_x=f_y=0$ gives $\sin x=\sin y$, so $x=y$ on this square. Then check whether the resulting equation has a solution in $(0,\pi/2)$.

## Solution

$$f_x=-\sin x-\sin(x+y),\qquad f_y=-\sin y-\sin(x+y).$$
If both equations hold, then $\sin x=\sin y$. On $0<x,y<\pi/2$ the sine is one-to-one, so $x=y$, and
$$\sin x+\sin(2x)=\sin x\,(1+2\cos x)=0.$$
Since $\sin x>0$ here, we need $\cos x=-\tfrac12$, that is $x=2\pi/3$, which is not in $(0,\pi/2)$. Therefore $f$ has **no critical points** on the given square.

The stationary point $(2\pi/3,2\pi/3)$ of the unrestricted function lies outside the square.
