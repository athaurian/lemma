---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q099"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 99
question_label: "12.7 Exercise 29"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q099.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

29. For the function $f(x,y)=\sqrt{x^{2}+y^{2}}$, find the second-order Taylor approximation based at $(x_{0},y_{0})=(3,4)$. Then estimate $f(3.1,3.9)$ using
(a) the first-order approximation,
(b) the second-order approximation, and
(c) your calculator directly.

## Hint

Compute $f$, $f_{x}$, $f_{y}$, $f_{xx}$, $f_{xy}$, $f_{yy}$ at $(3,4)$, then use $P_{2}=f+f_{x}\,dx+f_{y}\,dy+\frac12\left(f_{xx}\,dx^{2}+2f_{xy}\,dx\,dy+f_{yy}\,dy^{2}\right)$ with $dx=0.1$, $dy=-0.1$.

## Solution

At $(3,4)$, $x^{2}+y^{2}=25$ and $f=5$. The derivatives are
$$f_{x}=\frac{x}{\sqrt{x^{2}+y^{2}}},\qquad f_{y}=\frac{y}{\sqrt{x^{2}+y^{2}}},$$
$$f_{xx}=\frac{y^{2}}{(x^{2}+y^{2})^{3/2}},\qquad f_{xy}=-\frac{xy}{(x^{2}+y^{2})^{3/2}},\qquad f_{yy}=\frac{x^{2}}{(x^{2}+y^{2})^{3/2}},$$
so at $(3,4)$,
$$f_{x}=\frac35,\quad f_{y}=\frac45,\quad f_{xx}=\frac{16}{125},\quad f_{xy}=-\frac{12}{125},\quad f_{yy}=\frac{9}{125}.$$
Hence
$$P_{1}(x,y)=5+\frac35(x-3)+\frac45(y-4),$$
$$P_{2}(x,y)=P_{1}(x,y)+\frac12\left[\frac{16}{125}(x-3)^{2}-\frac{24}{125}(x-3)(y-4)+\frac{9}{125}(y-4)^{2}\right].$$
With $x-3=0.1$ and $y-4=-0.1$:
(a) $P_{1}(3.1,3.9)=5+0.06-0.08=4.98$.
(b) $P_{2}(3.1,3.9)=4.98+\frac12(0.00128+0.00192+0.00072)=4.98+0.00196=4.98196$.
(c) Directly, $f(3.1,3.9)=\sqrt{9.61+15.21}=\sqrt{24.82}\approx 4.981967$.