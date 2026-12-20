---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q137"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 137
question_label: "12.8 Exercise 37"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q137.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

37. A box is to be made where the material for the sides and the lid cost \$0.25 per square foot and the cost for the bottom is \$0.40 per square foot. Find the dimensions of a box with volume $2$ cubic feet that has minimum cost.

## Hint

With a square base of side $a$ and height $h$ the cost is $0.65a^{2}+0.5ah+0.5ah$ plus the volume condition $a^{2}h=2$.

## Solution

Let the base be $a$ by $b$ and the height $h$, with $abh=2$. The bottom costs $0.40\,ab$ and the four sides plus the lid cost $0.25(2ah+2bh+ab)$. Hence
$$C=0.65ab+0.5h(a+b),\qquad abh=2.$$
The Lagrange equations $\nabla C=\lambda\nabla(abh)$ give, after dividing by $h$, $b$ and $a$,
$$0.65b+0.5h=\lambda bh,\qquad 0.65a+0.5h=\lambda ah,\qquad 0.5(a+b)=\lambda ab.$$
The first two equations give $a=b$ (as in Problem 19). With $a=b=s$ and $h=2/s^{2}$:
$$C(s)=0.65s^{2}+\frac{2}{s},\qquad C'(s)=1.3s-\frac{2}{s^{2}}=0.$$
So $s^{3}=\frac{20}{13}$ and
$$s=\left(\frac{20}{13}\right)^{1/3}\approx 1.1544,\qquad h=\frac{2}{s^{2}}\approx 1.5007,$$
with minimum cost
$$C=3\left(\frac{13}{20}\right)^{1/3},$$
which is about \$2.60.
