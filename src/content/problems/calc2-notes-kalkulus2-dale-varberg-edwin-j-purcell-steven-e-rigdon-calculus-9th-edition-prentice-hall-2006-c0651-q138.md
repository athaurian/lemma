---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q138"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 138
question_label: "12.8 Exercise 38"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q138.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

38. A steel box without a lid having volume 60 cubic feet is to be made from material that costs \$4 per square foot for the bottom and \$1 per square foot for the sides. Welding the sides to the bottom costs \$3 per linear foot and welding the sides together costs \$1 per linear foot. Find the dimensions of the box that has minimum cost and find the minimum cost. Hint: Use symmetry to obtain one equation in one unknown and use a CAS or Newton's Method to approximate the solution.

## Hint

By symmetry the base is square, of side $a$, with height $h=60/a^{2}$. The cost is $C=4a^{2}+4ah+12a+4h$, where the last two terms are the welding costs.

## Solution

Let the base be $a$ by $a$ and the height $h$, so $a^{2}h=60$ and $h=60/a^{2}$. The costs are:

- The bottom material costs $4a^{2}$.
- The side material costs $4ah\cdot 1$.
- Welding the sides to the bottom costs $4a\cdot 3=12a$.
- Welding the sides together costs $4h\cdot 1=4h$.

Hence
$$C(a)=4a^{2}+\frac{240}{a}+12a+\frac{240}{a^{2}}$$
and
$$C'(a)=8a-\frac{240}{a^{2}}+12-\frac{480}{a^{3}}=0$$
is equivalent to
$$2a^{4}+3a^{3}-60a-120=0.$$
Newton's Method, starting from $a=3$, converges to
$$a\approx 3.2134,\qquad h=\frac{60}{a^{2}}\approx 5.8105.$$
The minimum cost is about \$177.79.
