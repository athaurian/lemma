---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q139"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 35
question_label: "13.7 Exercise 35"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q139.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If the temperature at $(x,y,z)$ is $T(x,y,z)=30-z$ degrees, find the average temperature of the solid of Figure 8.

## Hint

The average is $\frac{1}{V}\iiint T\,dV$ over the solid of Problem 33, with $V=4$.

## Solution

Over the solid of Problem 33, $V=4$ and $$\iiint z\,dV = \int_0^1\int_0^1\int_0^{6-2x-2z}z\,dy\,dz\,dx = \int_0^1\int_0^1 z(6-2x-2z)\,dz\,dx = \frac{11}{6}.$$ Hence $$\bar T = \frac{1}{4}\iiint(30-z)\,dV = 30-\frac{11/6}{4} = \boxed{\frac{709}{24}\approx 29.54}$$
