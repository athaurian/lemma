---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q177"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 177
question_label: "12.9 Exercise 23"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q177.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-25, find the maximum and minimum of the function $f$ over the closed and bounded set $S$. Use the methods of Section 12.8 to find the maximum and minimum on the interior of $S$; then use Lagrange multipliers to find the maximum and minimum over the boundary of $S$.

23. $f(x,y)=x^{2}+y^{2}+3x-xy$;

$S=\{(x,y):x^{2}+y^{2}\le 9\}$

## Hint

The interior critical point is $(-2,-1)$. On the circle set $\mu=1-\lambda$, which gives $x=2\mu y$ and $(4\mu^{2}+1)=(4\mu^{2}-1)^{2}$.

## Solution

$f_x=2x+3-y$ and $f_y=2y-x$. Setting both to zero gives $x=2y$ and $4y+3-y=0$, so $y=-1$, $x=-2$, and $f(-2,-1)=4+1-6-2=-3$.

On the boundary $x^{2}+y^{2}=9$:
$$2x+3-y=2\lambda x,\qquad 2y-x=2\lambda y.$$
With $\mu=1-\lambda$ these read $(2\mu)x-y=-3$ and $-x+(2\mu)y=0$, so $x=2\mu y$ and
$$y(4\mu^{2}-1)=-3.$$
The constraint $x^{2}+y^{2}=9$ gives $y^{2}(4\mu^{2}+1)=9$, hence
$$\frac{9}{(4\mu^{2}-1)^{2}}(4\mu^{2}+1)=9\ \Longrightarrow\ 4\mu^{2}+1=(4\mu^{2}-1)^{2},$$
which simplifies to $12\mu^{2}=16\mu^{4}$, so $\mu^{2}=\frac34$. Then $y=-\frac{3}{2}$ and $x=\mp\frac{3\sqrt3}{2}$, and
$$f=9+3x-xy=9\mp\frac{9\sqrt3}{2}-\frac{9\sqrt3}{4}=9\mp\frac{27\sqrt3}{4}.$$
The larger value is $9+\frac{27\sqrt3}{4}\approx 20.69$ and the smaller is $9-\frac{27\sqrt3}{4}\approx -2.69$.

Comparing with the interior value $-3$, the **maximum is $9+\frac{27\sqrt3}{4}$**, at $\left(\frac{3\sqrt3}{2},-\frac32\right)$, and the **minimum is $-3$**, at $(-2,-1)$.
