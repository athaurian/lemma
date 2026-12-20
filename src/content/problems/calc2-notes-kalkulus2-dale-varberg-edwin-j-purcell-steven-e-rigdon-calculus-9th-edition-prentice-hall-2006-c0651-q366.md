---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q366"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 366
question_label: "13.3 Exercise 21"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q366.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-32, sketch the indicated solid. Then find its volume by an iterated integration.

21. Tetrahedron bounded by the coordinate planes and the plane $z=6-2x-3y$

## Hint

The intercepts are $x=3$, $y=2$, $z=6$. The tetrahedron volume is $\frac{1}{6}$(product of intercepts).

## Solution

The plane meets the axes at $(3,0,0)$, $(0,2,0)$, $(0,0,6)$. The tetrahedron has volume
$$\frac{1}{6}(3)(2)(6)=6.$$
As an iterated integral, with $0\le x\le 3$ and $0\le y\le(6-2x)/3$,
$$V=\int_{0}^{3}\int_{0}^{(6-2x)/3}(6-2x-3y)\,dy\,dx=6.$$
