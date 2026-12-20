---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q324"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 324
question_label: "13.2 Exercise 21"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q324.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-24, find the volume under the surface in each figure.

21. $z=20-x-y$ over the rectangle $0\le x\le 2$, $0\le y\le 2$.

## Hint

The volume under a nonnegative surface is the double integral of the surface over the rectangle.

## Solution

The solid is bounded above by the plane $z=20-x-y$ and below by the rectangle $R=[0,2]\times[0,2]$. Its volume is
$$V = \int_0^2\int_0^2 (20-x-y)\,dy\,dx = \int_0^2\Big[20y-xy-\frac{y^2}{2}\Big]_{y=0}^{y=2}dx = \int_0^2 (38-2x)\,dx.$$
Hence
$$V = \Big[38x-x^2\Big]_0^2 = 76-4 = 72.$$
