---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q142"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 38
question_label: "13.7 Exercise 38"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q142.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the solid (Figure 9) in the first octant cut off from the square cylinder with sides $x=0$, $x=1$, $y=0$, and $y=1$ by the plane $x+y+z=4$. Find its volume in three ways.

(a) Hard way: by a $dx\,dz\,dy$ integration

(b) Easier way: by a $dz\,dy\,dx$ integration

(c) Easiest way: by Problem 23 of Section 13.6

## Hint

The solid is $0\le x\le 1$, $0\le y\le 1$, $0\le z\le 4-x-y$.

## Solution

The solid is $\{0\le x\le 1,\ 0\le y\le 1,\ 0\le z\le 4-x-y\}$.

(b) With $z$ innermost: $$V = \int_0^1\int_0^1\int_0^{4-x-y}dz\,dy\,dx = \int_0^1\int_0^1(4-x-y)\,dy\,dx = \int_0^1\left(\frac{7}{2}-x\right)dx = 3.$$

(a) With $x$ innermost: for $z\le 3-y$ we have $x$ from $0$ to $1$, while for $3-y\le z\le 4-y$ we have $0\le x\le 4-y-z$: $$V = \int_0^1\left[\int_0^{3-y}\int_0^1 dx\,dz + \int_{3-y}^{4-y}\int_0^{4-y-z}dx\,dz\right]dy = \int_0^1\left[(3-y)+\frac{1}{2}\right]dy = 3.$$

(c) The solid is under the plane $z=4-x-y$ over the unit square, so by Problem 23 of Section 13.6 its volume is $A\cdot f(\bar x,\bar y) = 1\cdot(4-\tfrac12-\tfrac12) = \boxed{3}$.
