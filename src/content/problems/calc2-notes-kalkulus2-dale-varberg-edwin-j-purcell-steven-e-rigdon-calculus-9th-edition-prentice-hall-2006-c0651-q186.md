---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q186"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 186
question_label: "12.9 Exercise 32"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q186.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

32. Drawing surfaces and level curves, plus using a little common sense, can allow us to solve some constrained extremum problems. Solve the following, which are based on the functions of Figures 6 through 9 of Section 12.1.

Maximize $z=-4x^{3}y^{2}$ subject to $x^{2}+y^{2}=1$.

## Hint

The constraint is a circle, so write $x=\cos t$, $y=\sin t$. The maximum has $x<0$.

## Solution

With $x=\cos t$ and $y=\sin t$:
$$z=-4\cos^{3}t\sin^{2}t=-4u^{3}(1-u^{2})=4u^{5}-4u^{3},\qquad u=\cos t.$$
On $u\in[-1,1]$,
$$\frac{dz}{du}=20u^{4}-12u^{2}=4u^{2}(5u^{2}-3),$$
so the critical points are $u=0$ and $u=\pm\sqrt{\frac35}$. Since $z>0$ requires $u<0$, the maximum is at $u=-\sqrt{\frac35}$:
$$z=4\left(-\frac{3\sqrt3}{5\sqrt5}\right)-4\left(-\frac{3\sqrt3}{5\sqrt5}\right)\cdot\frac35=\frac{24\sqrt{15}}{125}\approx 0.7437.$$
More directly, $z=\left(\frac35\right)^{3/2}\cdot\frac{16}{5}=\frac{24\sqrt{15}}{125}$ at
$$(x,y)=\left(-\sqrt{\frac35},\ \pm\sqrt{\frac25}\right).$$
