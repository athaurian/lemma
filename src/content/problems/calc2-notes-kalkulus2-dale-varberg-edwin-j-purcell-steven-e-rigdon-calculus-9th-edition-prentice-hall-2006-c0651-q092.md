---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q092"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 92
question_label: "12.7 Exercise 22"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q092.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

22. Use differentials to find the approximate amount of copper in the four sides and bottom of a rectangular copper tank that is 6 feet long, 4 feet wide, and 3 feet deep *inside*, if the sheet copper is $\frac{1}{4}$ inch thick. *Hint:* Make a sketch.

## Hint

The outer dimensions are $l+2t$, $b+2t$, $h+t$ with $t=1/48$ foot. Apply $dV=V_{l}\,dl+V_{b}\,db+V_{h}\,dh$.

## Solution

Let $V=lbh$ with interior dimensions $l=6$, $b=4$, $h=3$ feet, and let $t=\frac14$ inch $=\frac{1}{48}$ foot be the thickness. Because the tank is open at the top, the outer dimensions are $l+2t$, $b+2t$, and $h+t$ (two thicknesses on each side and one at the bottom). Hence
$$\Delta V\approx dV=\frac{\partial V}{\partial l}(2t)+\frac{\partial V}{\partial b}(2t)+\frac{\partial V}{\partial h}(t)=(bh)(2t)+(lh)(2t)+(lb)(t).$$
Substituting the values,
$$dV=\left(2(4)(3)+2(6)(3)+(6)(4)\right)\frac{1}{48}=(24+36+24)\frac{1}{48}=\frac{84}{48}=\frac74=1.75\ \text{ft}^{3}.$$
This is just the total surface area $84$ ft$^{2}$ times the thickness $1/48$ ft.