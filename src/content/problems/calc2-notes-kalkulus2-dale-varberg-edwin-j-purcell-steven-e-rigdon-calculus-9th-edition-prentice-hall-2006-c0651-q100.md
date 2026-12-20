---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q100"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 100
question_label: "12.7 Exercise 30"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q100.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

30. For the function $f(x,y)=\tan((x^{2}+y^{2})/64)$, find the second-order Taylor approximation based at $(x_{0},y_{0})=(0,0)$. Then estimate $f(0.2,-0.3)$ using
(a) the first-order approximation,
(b) the second-order approximation, and
(c) your calculator directly.

## Hint

All first derivatives vanish at the origin. Only $f_{xx}$ and $f_{yy}$ contribute to the quadratic term.

## Solution

Write $u=(x^{2}+y^{2})/64$. Then
$$f_{x}=\frac{x}{32}\sec^{2}u,\qquad f_{y}=\frac{y}{32}\sec^{2}u,$$
so $f_{x}(0,0)=f_{y}(0,0)=0$ and $P_{1}(x,y)=0$. The second derivatives at the origin are
$$f_{xx}(0,0)=\frac{1}{32},\qquad f_{yy}(0,0)=\frac{1}{32},\qquad f_{xy}(0,0)=0,$$
so
$$P_{2}(x,y)=\frac12\left(\frac{x^{2}}{32}+\frac{y^{2}}{32}\right)=\frac{x^{2}+y^{2}}{64}.$$
With $(x,y)=(0.2,-0.3)$, $x^{2}+y^{2}=0.13$:
(a) $P_{1}(0.2,-0.3)=0$.
(b) $P_{2}(0.2,-0.3)=\frac{0.13}{64}=0.00203125$.
(c) Directly, $f(0.2,-0.3)=\tan(0.13/64)=\tan(0.00203125)\approx 0.002031253$.