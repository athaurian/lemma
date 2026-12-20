---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q146"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 146
question_label: "12.8 Exercise 46"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q146.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 675)"
rubric_files: []
has_diagram: false
---

## Problem

46. In Problems 43-53, use your technology to find the point where the indicated maximum or minimum occurs and give the functional value at this point. Note that Problems 43-47 refer to the five functions from Section 12.1.

$f(x,y)=\exp(-x^{2}-y^{2}+xy/4)$; $-2\le x\le 2$, $-2\le y\le 2$; global maximum and global minimum. Check using calculus.

## Hint

The exponential is increasing, so maximize and minimize the exponent $E=-x^{2}-y^{2}+\frac{xy}{4}$. The interior critical point is $(0,0)$, and on the square the smallest $E$ is at $(2,-2)$ and $(-2,2)$.

## Solution

Let $E=-x^{2}-y^{2}+\frac{xy}{4}$, so $f=e^{E}$.
$$E_x=-2x+\frac{y}{4},\qquad E_y=-2y+\frac{x}{4}.$$
Setting both to zero gives $x=\frac{y}{8}$ and $y=\frac{x}{8}$, so $x=y=0$. The Hessian
$$\begin{pmatrix}-2 & \frac14\\ \frac14 & -2\end{pmatrix}$$
is negative definite ($D=4-\frac{1}{16}>0$ and $E_{xx}<0$), so $(0,0)$ is a maximum of $E$, with $f(0,0)=1$.

The minimum of $E$ on the square is at a corner, since $E$ is concave. At $(2,-2)$ and $(-2,2)$:
$$E=-4-4-\frac{4}{4}=-9,$$
while at $(2,2)$ and $(-2,-2)$: $E=-4-4+1=-7$. Along the edges, for example at $x=2$,
$$E=-4-y^{2}+\frac{y}{2},$$
a downward parabola with vertex at $y=\frac14$, so its minimum on $[-2,2]$ is at $y=-2$, with $E=-9$.

The **global maximum is $1$** at $(0,0)$ and the **global minimum is $e^{-9}$** at $(2,-2)$ and $(-2,2)$.
