---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q234"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 11
question_label: "13.10 Sample Test Problem 11"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q234.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate $\iiint_S z^2\,dV$, where $S$ is the region bounded by $x^2+z = 1$ and $y^2+z = 1$ and the $xy$-plane.

## Hint

At height $z$ the cross-section is a square. Solve $x^2 = 1-z$ and $y^2 = 1-z$ for $0\le z\le 1$.

## Solution

The surfaces $x^2+z = 1$ and $y^2+z = 1$ meet the $xy$-plane ($z=0$) in $x = \pm 1$ and $y = \pm 1$. At height $z\in[0,1]$ the cross-section is the square
$$|x|\le\sqrt{1-z}, \qquad |y|\le\sqrt{1-z},$$
whose side is $2\sqrt{1-z}$ and whose area is $4(1-z)$. Hence
$$\iiint_S z^2\,dV = \int_0^1 z^2\cdot 4(1-z)\,dz = 4\left[\frac{z^3}{3}-\frac{z^4}{4}\right]_0^1 = 4\left(\frac{1}{3}-\frac{1}{4}\right) = \boxed{\frac{1}{3}}$$
