---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q036"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 36
question_label: "12.5 Exercise 36"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q036.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 656)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] Where will a raindrop landing above the point $(4,1)$ on the surface
$$z=\sin x+\sin y-\sin(x+y),$$
$0\le x\le 2\pi$, $0\le y\le 2\pi$, come to rest?

## Hint

The drop comes to rest at a local minimum of $z$, where $\nabla z=\mathbf{0}$ and the Second Partials Test gives $D>0$, $z_{xx}>0$. Integrate the steepest-descent system from $(4,1)$.

## Solution

Here
$$\nabla z=(\cos x-\cos(x+y),\ \cos y-\cos(x+y)).$$
The interior critical points satisfy $\cos x=\cos y=\cos(x+y)$. Within the square they are $(0,0)$, $(2\pi/3,2\pi/3)$, $(4\pi/3,4\pi/3)$, $(2\pi,2\pi)$ and the corners of the form $(0,2\pi)$, $(2\pi,0)$. Evaluating $z$:
$$z(0,0)=0,\quad z\left(\frac{2\pi}{3},\frac{2\pi}{3}\right)=\frac{3\sqrt{3}}{2},\quad z\left(\frac{4\pi}{3},\frac{4\pi}{3}\right)=-\frac{3\sqrt{3}}{2},$$
and $z=0$ at $(2\pi,2\pi)$. The Second Partials Test at $(4\pi/3,4\pi/3)$:
$$z_{xx}=-\sin x=-\sin\frac{4\pi}{3}=\frac{\sqrt{3}}{2}>0,\qquad z_{yy}=\frac{\sqrt{3}}{2},\qquad z_{xy}=\sin(x+y)=\sin\frac{8\pi}{3}=\frac{\sqrt{3}}{2},$$
so $D=\frac{3}{4}-\frac{3}{4}=0$ and the test is inconclusive (the function has flat quartic-like behavior there). Numerically integrating the steepest-descent system
$$x'=-\cos x+\cos(x+y),\qquad y'=-\cos y+\cos(x+y)$$
from $(4,1)$ converges to
$$\left(\frac{4\pi}{3},\frac{4\pi}{3}\right)\approx(4.19,4.19),$$
where $z\approx -2.60$ is the lowest value on the square. The raindrop therefore comes to rest at approximately $(4.19,4.19)$.
