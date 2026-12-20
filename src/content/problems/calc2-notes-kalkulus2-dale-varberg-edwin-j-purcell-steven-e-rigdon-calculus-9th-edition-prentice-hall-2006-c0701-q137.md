---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q137"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 33
question_label: "13.7 Exercise 33"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q137.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the solid (Figure 8) in the first octant cut off from the square cylinder with sides $x=0$, $x=1$, $z=0$, and $z=1$ by the plane $2x+y+2z=6$. Find its volume in three ways.

(a) Hard way: by a $dz\,dy\,dx$ integration

(b) Easier way: by a $dy\,dx\,dz$ integration

(c) Easiest way: by Problem 23 of Section 13.6

## Hint

The solid is $0\le x\le 1$, $0\le z\le 1$, $0\le y\le 6-2x-2z$.

## Solution

The solid is $\{0\le x\le 1,\ 0\le z\le 1,\ 0\le y\le 6-2x-2z\}$.

(b) With $y$ innermost: $$V = \int_0^1\int_0^1\int_0^{6-2x-2z}dy\,dx\,dz = \int_0^1\int_0^1(6-2x-2z)\,dx\,dz = \int_0^1 5-2z\,dz = 4.$$

(a) With $z$ innermost, for $0\le y\le 4-2x$ we have $0\le z\le 1$, while for $4-2x\le y\le 6-2x$ the plane gives $0\le z\le\frac{6-2x-y}{2}$: $$V = \int_0^1\left[\int_0^{4-2x}\int_0^1 dz\,dy + \int_{4-2x}^{6-2x}\int_0^{(6-2x-y)/2}dz\,dy\right]dx = \int_0^1\left[(4-2x)+\frac{(2-2x)^2}{4}\right]dx = 4.$$

(c) The solid is under the plane $y=6-2x-2z$ over the unit square in the $xz$-plane. By Problem 23 of Section 13.6 its volume is $A\cdot f(\bar x,\bar z) = 1\cdot(6-1-1) = \boxed{4}$.
