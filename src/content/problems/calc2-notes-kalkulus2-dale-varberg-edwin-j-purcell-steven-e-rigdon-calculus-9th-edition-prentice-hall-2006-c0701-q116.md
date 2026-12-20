---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q116"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 12
question_label: "13.7 Exercise 12"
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

$S=\{(x,y,z): 0\le x\le\sqrt{4-y^2},\ 0\le y\le 2,\ 0\le z\le 3\}$

## Hint

The base is the quarter disk $x\ge 0$, $x^2+y^2\le 4$, $y\ge 0$, extruded from $z=0$ to $z=3$.

## Solution

The base is the quarter disk $x^2+y^2\le 4$ with $x,y\ge 0$, and $S$ is the quarter cylinder of height $3$ over it. With $z$ innermost, $$\iiint_S f\,dV = \boxed{\int_0^2\int_0^{\sqrt{4-y^2}}\int_0^3 f(x,y,z)\,dz\,dx\,dy}$$
