---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q119"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 15
question_label: "13.7 Exercise 15"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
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

$S=\{(x,y,z): 0\le x\le 3z,\ 0\le y\le 4-x-2z,\ 0\le z\le 2\}$

## Hint

The $x$-limits depend on $z$, so put $z$ outermost.

## Solution

Since the $x$-limits depend on $z$ and the $y$-limits on both $x$ and $z$, the natural order is $y$, then $x$, then $z$: $$\iiint_S f\,dV = \boxed{\int_0^2\int_0^{3z}\int_0^{4-x-2z} f(x,y,z)\,dy\,dx\,dz}$$
