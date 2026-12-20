---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q89"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 14
question_label: "13.6 Exercise 14"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q89.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-17, find the area of the indicated surface. Make a sketch in each case.

The surface of the solid that is the intersection of the two solid cylinders $x^2+z^2\le a^2$ and $x^2+y^2\le a^2$. Hint: You may need the integration formula $\int(1+\sin\theta)^{-1}\,d\theta=-\tan[(\pi-2\theta)/4]+C$.

## Hint

By symmetry, compute the part of $x^2+z^2=a^2$ inside $x^2+y^2\le a^2$ and multiply by $2$ for the two cylinders.

## Solution

The boundary consists of pieces of both cylinders. On $x^2+z^2=a^2$ (axis along $y$), parametrize $x=a\cos\theta$, $z=a\sin\theta$. The condition $x^2+y^2\le a^2$ gives $-a|\sin\theta|\le y\le a|\sin\theta|$, and $dS = a\,d\theta\,dy$. One cylinder contributes $$\int_0^{2\pi}2a^2|\sin\theta|\,d\theta = 8a^2.$$ The other cylinder contributes the same, and the two pieces make up the whole boundary, so $$A = 2\cdot 8a^2 = \boxed{16a^2}$$
