---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q138"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 34
question_label: "13.7 Exercise 34"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q138.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Assuming that the density of the solid of Figure 8 is a constant $k$, find the moment of inertia of the solid with respect to the $y$-axis.

## Hint

With the solid of Problem 33, $I_y=\iiint (x^2+z^2)\,k\,dV$.

## Solution

The solid is $0\le x\le 1$, $0\le z\le 1$, $0\le y\le 6-2x-2z$, and the distance from the $y$-axis squared is $x^2+z^2$: $$I_y = k\int_0^1\int_0^1\int_0^{6-2x-2z}(x^2+z^2)\,dy\,dz\,dx = k\int_0^1\int_0^1(x^2+z^2)(6-2x-2z)\,dz\,dx = \boxed{\frac{7k}{3}}$$
