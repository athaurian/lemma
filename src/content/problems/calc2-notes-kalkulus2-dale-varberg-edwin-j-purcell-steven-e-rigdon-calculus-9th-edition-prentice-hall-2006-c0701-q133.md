---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q133"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 29
question_label: "13.7 Exercise 29"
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

In Problems 29-32, write the given iterated integral as an iterated integral with the indicated order of integration.

$$\int_0^1\int_0^{\sqrt{1-y^2}}\int_0^{\sqrt{1-y^2-z^2}} f(x,y,z)\,dx\,dz\,dy; dz\,dy\,dx$$

## Hint

The region is the first-octant part of the unit ball $x^2+y^2+z^2\le 1$.

## Solution

The given limits describe the first-octant part of the unit ball, $x,y,z\ge 0$, $x^2+y^2+z^2\le 1$. Solving for $z$ first, then $y$, then $x$: $$\boxed{\int_0^1\int_0^{\sqrt{1-x^2}}\int_0^{\sqrt{1-x^2-y^2}} f(x,y,z)\,dz\,dy\,dx}$$
