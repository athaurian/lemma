---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q176"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 176
question_label: "12.9 Exercise 22"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q176.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-25, find the maximum and minimum of the function $f$ over the closed and bounded set $S$. Use the methods of Section 12.8 to find the maximum and minimum on the interior of $S$; then use Lagrange multipliers to find the maximum and minimum over the boundary of $S$.

22. $f(x,y)=x+y-xy$; $S=\{(x,y):x^{2}+y^{2}\le 9\}$

## Hint

The interior critical point is $(1,1)$. On the circle, subtract the two Lagrange equations to factor $(x-y)(x+y-1)=0$.

## Solution

$f_x=1-y$ and $f_y=1-x$, so $(1,1)$ is the only interior critical point, with $f(1,1)=1$.

On the boundary $x^{2}+y^{2}=9$:
$$1-y=2\lambda x,\qquad 1-x=2\lambda y.$$
Multiplying the first by $y$ and the second by $x$ and subtracting,
$$y-y^{2}-x+x^{2}=(x-y)(x+y-1)=0.$$

- If $x=y$, then $x=\pm\frac{3}{\sqrt2}$ and $f=2x-x^{2}=\pm 3\sqrt2-\frac92$, that is about $-0.257$ or $-8.743$.
- If $x+y=1$, then $xy=\frac{(x+y)^{2}-(x^{2}+y^{2})}{2}=\frac{1-9}{2}=-4$ and $f=1+4=5$.

Comparing with $f(1,1)=1$, the **maximum is $5$**, at the two boundary points where $x+y=1$, and the **minimum is $-\frac92-3\sqrt2$**, at $\left(-\frac{3}{\sqrt2},-\frac{3}{\sqrt2}\right)$.
