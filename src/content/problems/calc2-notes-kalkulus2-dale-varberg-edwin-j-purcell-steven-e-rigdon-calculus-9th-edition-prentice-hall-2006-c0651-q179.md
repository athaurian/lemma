---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q179"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 179
question_label: "12.9 Exercise 25"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q179.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-25, find the maximum and minimum of the function $f$ over the closed and bounded set $S$. Use the methods of Section 12.8 to find the maximum and minimum on the interior of $S$; then use Lagrange multipliers to find the maximum and minimum over the boundary of $S$.

25. $f(x,y)=(1+x+y)^{2}$; $S=\left\{(x,y):\frac{x^{2}}{4}+\frac{y^{2}}{16}\le 1\right\}$

## Hint

$f\ge 0$, and $f=0$ exactly on the line $x+y=-1$, which meets the ellipse. For the maximum, maximize $x+y$ on the ellipse, which is the same as maximizing the projection of $(x,y)$ onto $(1,1)$.

## Solution

Since $f=(1+x+y)^{2}\ge 0$, the minimum is $0$ wherever $x+y=-1$. The line $x+y=-1$ meets the ellipse, for example at $\left(-\frac12,-\frac12\right)$, where $\frac{1/4}{4}+\frac{1/4}{16}<1$. So the **minimum is $0$**.

For the maximum, maximize $x+y$ on the ellipse. Lagrange with $h=x+y$ and $g=\frac{x^{2}}{4}+\frac{y^{2}}{16}-1$:
$$1=\frac{\lambda x}{2},\qquad 1=\frac{\lambda y}{8},$$
so $y=4x$. The constraint gives $\frac{x^{2}}{4}+\frac{16x^{2}}{16}=\frac{x^{2}}{4}+x^{2}=\frac{5x^{2}}{4}=1$, so $x=\pm\frac{2}{\sqrt5}$ and $y=\pm\frac{8}{\sqrt5}$, with $x+y=\pm 2\sqrt5$.

Hence $1+x+y$ ranges up to $1+2\sqrt5$, and the **maximum is**
$$(1+2\sqrt5)^{2}=21+4\sqrt5\approx 29.94,$$
at $\left(\frac{2}{\sqrt5},\frac{8}{\sqrt5}\right)$. The other boundary point gives $(1-2\sqrt5)^{2}=21-4\sqrt5$, which is smaller.
