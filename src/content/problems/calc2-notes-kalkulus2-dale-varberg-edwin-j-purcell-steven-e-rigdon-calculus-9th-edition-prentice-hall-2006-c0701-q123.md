---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q123"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 19
question_label: "13.7 Exercise 19"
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

$S$ is the region in the first octant bounded by the cylinder $y^2+z^2=1$ and the planes $x=1$ and $x=4$.

## Hint

The cylinder gives $y^2+z^2\le 1$, and $x$ runs independently from $1$ to $4$.

## Solution

In the first octant $y,z\ge 0$, and $y^2+z^2\le 1$ gives $0\le z\le 1$, $0\le y\le\sqrt{1-z^2}$. The $x$-limits are $1\le x\le 4$, so $$\iiint_S f\,dV = \boxed{\int_0^1\int_0^{\sqrt{1-z^2}}\int_1^4 f(x,y,z)\,dx\,dy\,dz}$$
