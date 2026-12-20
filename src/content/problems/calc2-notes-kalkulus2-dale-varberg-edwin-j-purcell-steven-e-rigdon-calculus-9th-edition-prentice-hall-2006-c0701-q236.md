---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q236"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 13
question_label: "13.10 Sample Test Problem 13"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q236.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the center of mass of the rectangular lamina bounded by $x = 1$, $x = 3$, $y = 0$, and $y = 2$ if the density is $\delta(x,y) = xy^2$.

## Hint

Compute $m = \iint\delta\,dA$, $\bar x = \frac{1}{m}\iint x\delta\,dA$ and $\bar y = \frac{1}{m}\iint y\delta\,dA$. The rectangle lets the integrals separate.

## Solution

The mass is
$$m = \int_1^3\int_0^2 xy^2\,dy\,dx = \left[\frac{x^2}{2}\right]_1^3\left[\frac{y^3}{3}\right]_0^2 = 4\cdot\frac{8}{3} = \frac{32}{3}.$$
Then
$$\bar x = \frac{1}{m}\int_1^3\int_0^2 x^2y^2\,dy\,dx = \frac{3}{32}\cdot\frac{26}{3}\cdot\frac{8}{3} = \frac{13}{6}, \qquad \bar y = \frac{1}{m}\int_1^3\int_0^2 xy^3\,dy\,dx = \frac{3}{32}\cdot 4\cdot 4 = \frac{3}{2}.$$
The center of mass is $\boxed{\left(\frac{13}{6},\,\frac{3}{2}\right)}$.
