---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q160"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 160
question_label: "12.9 Exercise 6"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q160.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 680)"
rubric_files: []
has_diagram: false
---

## Problem

6. Find the minimum of $f(x,y,z)=4x-2y+3z$ subject to the constraint $2x^{2}+y^{2}-3z=0$.

## Hint

The constraint gives $z=\frac{2x^{2}+y^{2}}{3}$. Substitute and minimize a free function of two variables.

## Solution

With $z=\frac{2x^{2}+y^{2}}{3}$,
$$f=4x-2y+2x^{2}+y^{2}.$$
Then
$$f_x=4+4x=0\ \Longrightarrow\ x=-1,\qquad f_y=-2+2y=0\ \Longrightarrow\ y=1,$$
and $z=\frac{2+1}{3}=1$. The Hessian is $\begin{pmatrix}4 & 0\\ 0 & 2\end{pmatrix}$, positive definite, so this is a minimum. The minimum value is
$$f(-1,1,1)=-4-2+3=-3.$$
