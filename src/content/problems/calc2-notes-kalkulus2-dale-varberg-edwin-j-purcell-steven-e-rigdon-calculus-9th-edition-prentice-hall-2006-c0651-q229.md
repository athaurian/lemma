---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q229"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 229
question_label: "Sample Test Problem 20"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q229.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

If $F(x,y)=x^{3}-xy^{2}-y^{4}$, $x=2\cos 3t$, and $y=3\sin t$, find $dF/dt$ at $t=0$.

## Hint

At $t=0$, $x=2$ and $y=0$, while $x'=-6\sin 3t=0$ and $y'=3\cos t=3$.

## Solution

By the chain rule,
$$\frac{dF}{dt}=F_x\frac{dx}{dt}+F_y\frac{dy}{dt},$$
with $F_x=3x^{2}-y^{2}$ and $F_y=-2xy-4y^{3}$. At $t=0$: $x=2$, $y=0$, $x'=0$, $y'=3$, so
$$F_x=12,\quad F_y=0,\quad \frac{dF}{dt}=12\cdot 0+0\cdot 3=0.$$
