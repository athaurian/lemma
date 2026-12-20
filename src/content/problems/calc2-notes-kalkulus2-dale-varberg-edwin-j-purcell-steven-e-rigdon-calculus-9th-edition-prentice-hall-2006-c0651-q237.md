---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q237"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 237
question_label: "Sample Test Problem 28"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q237.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

Use Lagrange multipliers to find the maximum and the minimum of $f(x,y)=xy$ subject to the constraint $x^{2}+y^{2}=1$.

## Hint

Solve $\nabla f=\lambda\nabla g$ with $g=x^{2}+y^{2}-1$, or parametrize the circle.

## Solution

Let $g=x^{2}+y^{2}-1$. The Lagrange equations are
$$y=2\lambda x,\qquad x=2\lambda y,\qquad x^{2}+y^{2}=1.$$
Multiplying the first two gives $xy=4\lambda^{2}xy$, so either $xy=0$ or $\lambda=\pm\frac{1}{2}$. If $xy=0$, then one coordinate is zero and the other is $\pm 1$, giving $f=0$. If $\lambda=\pm\frac{1}{2}$, then $x=\pm y$ and $x^{2}+y^{2}=1$ gives $x=y=\pm\frac{1}{\sqrt{2}}$ or $x=-y=\pm\frac{1}{\sqrt{2}}$, with $f=\pm\frac{1}{2}$.

Hence the maximum is $\frac{1}{2}$ (at $(\pm\frac{1}{\sqrt{2}},\pm\frac{1}{\sqrt{2}})$ with equal signs) and the minimum is $-\frac{1}{2}$ (at points with opposite signs). Equivalently, on $x=\cos\theta$, $y=\sin\theta$, $f=\frac{1}{2}\sin 2\theta$.
