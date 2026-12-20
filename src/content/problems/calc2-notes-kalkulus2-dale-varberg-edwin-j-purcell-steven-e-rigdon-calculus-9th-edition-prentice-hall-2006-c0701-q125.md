---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q125"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 21
question_label: "13.7 Exercise 21"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q125.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 21-28, use triple iterated integrals to find the indicated quantities.

Volume of the solid in the first octant bounded by $y=2x^2$ and $y+4z=8$

## Hint

The projection is $0\le x\le 2$, $2x^2\le y\le 8$, and $0\le z\le(8-y)/4$.

## Solution

The solid is $0\le x\le 2$, $2x^2\le y\le 8$, $0\le z\le\frac{8-y}{4}$: $$V = \int_0^2\int_{2x^2}^{8}\frac{8-y}{4}\,dy\,dx = \int_0^2\frac{(8-2x^2)^2}{8}\,dx = \int_0^2\left(8-4x^2+\frac{x^4}{2}\right)dx = \boxed{\frac{128}{15}}$$
