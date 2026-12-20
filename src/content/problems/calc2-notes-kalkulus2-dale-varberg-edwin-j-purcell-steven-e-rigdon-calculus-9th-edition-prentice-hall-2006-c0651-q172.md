---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q172"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 172
question_label: "12.9 Exercise 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q172.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
references:
  - kind: "problem"
    label: "Problem 38"
    id: null
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 674
    excerpt: "A steel box without a lid having volume 60 cubic feet is to be made from material that costs \\$4 per square foot for the bottom and \\$1 per square foot for the sides. Welding the sides to the bottom costs \\$3 per linear foot and welding the sides together costs \\$1 per linear foot. Find the dimensions of the box that has minimum cost and find the minimum cost. Hint: Use symmetry to obtain one equation in one unknown and use a CAS or Newton's Method to approximate the solution."
has_diagram: false
---

## Problem

In Problems 13-20, use the method of Lagrange multipliers to solve these problems from Section 12.8.

18. Problem 38

## Hint

This is Problem 38 of Section 12.8: a lidless steel box of volume 60, bottom \$4 per square foot, sides \$1, welding to the bottom \$3 per linear foot and sides together \$1 per linear foot. Minimize $4xy+2h(x+y)+6(x+y)+4h$ subject to $xyh=60$.

## Solution

With base $x$ by $y$ and height $h$, the cost is
$$C=4xy+2h(x+y)+6(x+y)+4h,\qquad xyh=60,$$
where the side material is $2h(x+y)$ at \$1, the welding to the bottom is $2(x+y)$ at \$3, and the four vertical seams are $4h$ at \$1.

The Lagrange equations, together with the symmetry of the problem, give $x=y=s$: the equations for $x$ and $y$ are $4y+2h+6=\lambda yh$ and $4x+2h+6=\lambda xh$, and subtracting gives $(y-x)(4-\lambda h)=0$, so either $x=y$ or $\lambda h=4$. The second alternative leads back to $x=y$ once the $h$ equation is used, so the minimizer has a square base.

With $x=y=s$, $h=60/s^{2}$:
$$C=4s^{2}+\frac{240}{s}+12s+\frac{240}{s^{2}},$$
and $C'(s)=0$ is equivalent to
$$2s^{4}+3s^{3}-60s-120=0.$$
Numerically,
$$s\approx 3.2134,\qquad h\approx 5.8105,$$
and the minimum cost is
$$C\approx 177.79\ \text{dollars}.$$
