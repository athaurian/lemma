---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q228"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 5
question_label: "13.10 Sample Test Problem 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q228.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 5-8, rewrite the iterated integral with the indicated order of integration. Make a sketch first.
$$\int_0^1\int_x^1 f(x,y)\,dy\,dx;\ dx\,dy$$

## Hint

The region is the triangle $0\le x\le y\le 1$. For a fixed $y$, which range does $x$ cover?

## Solution

The limits $0\le x\le 1$, $x\le y\le 1$ describe the triangle with vertices $(0,0)$, $(1,0)$ and $(1,1)$, that is $0\le y\le 1$ with $0\le x\le y$. Hence
$$\int_0^1\int_x^1 f(x,y)\,dy\,dx = \int_0^1\int_0^y f(x,y)\,dx\,dy.$$
