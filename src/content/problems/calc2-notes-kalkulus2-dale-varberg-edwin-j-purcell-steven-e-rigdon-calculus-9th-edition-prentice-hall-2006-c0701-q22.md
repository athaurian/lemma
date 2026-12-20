---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q22"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 22
question_label: "13.4 Exercise 22"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q22.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 19-26, evaluate by using polar coordinates. Sketch the region of integration first.

$$\iint_S y\,dA,$$ where $S$ is the first quadrant polar rectangle inside $x^2+y^2=4$ and outside $x^2+y^2=1$

## Hint

$S$ is $1\le r\le 2$, $0\le\theta\le\pi/2$, with $y=r\sin\theta$.

## Solution

In polar coordinates $S$ is $1\le r\le 2$, $0\le\theta\le\pi/2$, and $y=r\sin\theta$. $$\iint_S y\,dA = \int_0^{\pi/2}\int_1^2 r^2\sin\theta\,dr\,d\theta = \left[\frac{r^3}{3}\right]_1^2\left[-\cos\theta\right]_0^{\pi/2} = \frac{7}{3}\cdot 1 = \boxed{\frac{7}{3}}$$
