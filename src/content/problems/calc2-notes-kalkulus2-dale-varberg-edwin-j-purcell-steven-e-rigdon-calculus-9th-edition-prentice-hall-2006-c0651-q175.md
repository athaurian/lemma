---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q175"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 175
question_label: "12.9 Exercise 21"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q175.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-25, find the maximum and minimum of the function $f$ over the closed and bounded set $S$. Use the methods of Section 12.8 to find the maximum and minimum on the interior of $S$; then use Lagrange multipliers to find the maximum and minimum over the boundary of $S$.

21. $f(x,y)=10+x+y$; $S=\{(x,y):x^{2}+y^{2}\le 1\}$

## Hint

The gradient is never zero, so there is no interior critical point. On the circle use Lagrange: $1=2\lambda x$ and $1=2\lambda y$ force $x=y$.

## Solution

$\nabla f=(1,1)\ne\mathbf{0}$, so $f$ has no critical point in the interior.

On the boundary $x^{2}+y^{2}=1$:
$$1=2\lambda x,\qquad 1=2\lambda y,$$
so $x=y=\pm\frac{1}{\sqrt2}$. There
$$f=10\pm\frac{2}{\sqrt2}=10\pm\sqrt2.$$

The **maximum is $10+\sqrt2$**, at $\left(\frac{1}{\sqrt2},\frac{1}{\sqrt2}\right)$, and the **minimum is $10-\sqrt2$**, at $\left(-\frac{1}{\sqrt2},-\frac{1}{\sqrt2}\right)$.
