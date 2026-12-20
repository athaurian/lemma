---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q26"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 26
question_label: "13.4 Exercise 26"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 19-26, evaluate by using polar coordinates. Sketch the region of integration first.

$$\int_1^2\int_0^{\sqrt{2x-x^2}} (x^2+y^2)^{-1/2}\,dy\,dx$$

## Hint

Completing the square, $2x-x^2=1-(x-1)^2$, so the region is the upper half of the disk $(x-1)^2+y^2\le 1$, described in polar coordinates by $0\le r\le 2\cos\theta$, $0\le\theta\le\pi/2$.

## Solution

Since $2x-x^2=1-(x-1)^2$, the region is the upper half of the disk $(x-1)^2+y^2\le 1$, which in polar coordinates is $0\le r\le 2\cos\theta$, $0\le\theta\le\pi/2$. The integrand times $r\,dr\,d\theta$ is $(r^2)^{-1/2}r\,dr\,d\theta = dr\,d\theta$. $$\int_1^2\int_0^{\sqrt{2x-x^2}} (x^2+y^2)^{-1/2}\,dy\,dx = \int_0^{\pi/2}\int_0^{2\cos\theta} dr\,d\theta = \int_0^{\pi/2}2\cos\theta\,d\theta = \boxed{2}$$
