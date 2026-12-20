---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q178"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 178
question_label: "12.9 Exercise 24"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q178.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-25, find the maximum and minimum of the function $f$ over the closed and bounded set $S$. Use the methods of Section 12.8 to find the maximum and minimum on the interior of $S$; then use Lagrange multipliers to find the maximum and minimum over the boundary of $S$.

24. $f(x,y)=\dfrac{x}{1+y^{2}}$; $S=\left\{(x,y):\frac{x^{2}}{4}+\frac{y^{2}}{9}\le 1\right\}$

## Hint

There is no interior critical point because $f_x=\frac{1}{1+y^{2}}\ne 0$. On the ellipse write $x=2\cos t$, $y=3\sin t$, which makes $f$ an increasing function of $\cos t$.

## Solution

$f_x=\frac{1}{1+y^{2}}$, which is never zero, so there is no interior critical point.

On the boundary $\frac{x^{2}}{4}+\frac{y^{2}}{9}=1$ use Lagrange's equations:
$$\frac{1}{1+y^{2}}=\frac{\lambda x}{2},\qquad -\frac{2xy}{(1+y^{2})^{2}}=\frac{2\lambda y}{9}.$$
The second equation gives $y=0$ or $\lambda=-\frac{9x}{(1+y^{2})^{2}}$.

Equivalently, parametrize the ellipse by $x=2\cos t$, $y=3\sin t$. Then
$$f=\frac{2\cos t}{1+9\sin^{2}t}=\frac{2\cos t}{10-9\cos^{2}t}.$$
With $c=\cos t\in[-1,1]$ this is $\frac{2c}{10-9c^{2}}$, whose derivative with respect to $c$ is $\frac{20+18c^{2}}{(10-9c^{2})^{2}}>0$, so it is increasing in $c$. Hence the extrema are at $c=\pm 1$:

The **maximum is $2$**, at $(2,0)$, and the **minimum is $-2$**, at $(-2,0)$.
