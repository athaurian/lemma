---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q325"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 325
question_label: "13.2 Exercise 22"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q325.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-24, find the volume under the surface in each figure.

22. $z=25-x^2-y^2$ over the rectangle $0\le x\le 2$, $0\le y\le 2$.

## Hint

Integrate the paraboloid $25-x^2-y^2$ over the square $[0,2]\times[0,2]$.

## Solution

The solid is bounded above by the paraboloid $z=25-x^2-y^2$ and below by $R=[0,2]\times[0,2]$. Its volume is
$$V = \int_0^2\int_0^2 (25-x^2-y^2)\,dy\,dx = \int_0^2 \Big(50-2x^2-\frac{8}{3}\Big)dx.$$
Then
$$V = \int_0^2 \left(\frac{142}{3}-2x^2\right)dx = \left[\frac{142x}{3}-\frac{2x^3}{3}\right]_0^2 = \frac{284}{3}-\frac{16}{3} = \frac{268}{3}.$$
