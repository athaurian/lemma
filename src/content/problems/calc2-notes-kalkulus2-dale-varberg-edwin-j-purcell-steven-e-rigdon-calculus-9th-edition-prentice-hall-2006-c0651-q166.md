---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q166"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 166
question_label: "12.9 Exercise 12"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q166.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

12. Find the maximum volume of the first-octant rectangular box with faces parallel to the coordinate planes, one vertex at $(0,0,0)$, and diagonally opposite vertex on the plane
$$\frac{x}{a}+\frac{y}{b}+\frac{z}{c}=1.$$

## Hint

Maximize $V=xyz$ subject to $\frac{x}{a}+\frac{y}{b}+\frac{z}{c}=1$ with $x,y,z>0$.

## Solution

Maximize $V=xyz$ subject to $g=\frac{x}{a}+\frac{y}{b}+\frac{z}{c}-1=0$. Lagrange's equations:
$$yz=\frac{\lambda}{a},\qquad xz=\frac{\lambda}{b},\qquad xy=\frac{\lambda}{c}.$$
Multiplying by $x$, $y$, $z$ gives
$$xyz=\frac{\lambda x}{a}=\frac{\lambda y}{b}=\frac{\lambda z}{c},$$
so $\frac{x}{a}=\frac{y}{b}=\frac{z}{c}=\frac13$ by the constraint. Hence $x=\frac a3$, $y=\frac b3$, $z=\frac c3$ and
$$V=\frac{abc}{27}.$$
