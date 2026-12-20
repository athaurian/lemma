---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q115"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 11
question_label: "13.7 Exercise 11"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-20, sketch the solid $S$. Then write an iterated integral for

$$\iiint_S f(x,y,z)\,dV$$

$S=\{(x,y,z): 0\le x\le 1,\ 0\le y\le 3,\ 0\le z\le\frac{1}{6}(12-3x-2y)\}$

## Hint

$S$ lies under the plane $3x+2y+6z=12$ over the rectangle $0\le x\le 1$, $0\le y\le 3$.

## Solution

The top surface is the plane $z=\frac{12-3x-2y}{6}$, over the rectangle $0\le x\le 1$, $0\le y\le 3$. With the $z$-limits already given, $$\iiint_S f\,dV = \boxed{\int_0^1\int_0^3\int_0^{(12-3x-2y)/6} f(x,y,z)\,dz\,dy\,dx}$$
