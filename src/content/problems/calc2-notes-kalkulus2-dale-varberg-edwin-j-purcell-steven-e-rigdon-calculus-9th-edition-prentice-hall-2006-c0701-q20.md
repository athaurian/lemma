---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q20"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 20
question_label: "13.4 Exercise 20"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 19-26, evaluate by using polar coordinates. Sketch the region of integration first.

$$\iint_S \sqrt{4-x^2-y^2}\,dA,$$ where $S$ is the first quadrant sector of the circle $x^2+y^2=4$ between $y=0$ and $y=x$.

## Hint

In polar coordinates $S$ is $0\le r\le 2$, $0\le\theta\le\pi/4$, and the integrand is $\sqrt{4-r^2}$.

## Solution

The lines $y=0$ and $y=x$ are $\theta=0$ and $\theta=\pi/4$, so $S$ is $0\le r\le 2$, $0\le\theta\le\pi/4$. $$\iint_S \sqrt{4-x^2-y^2}\,dA = \int_0^{\pi/4}\int_0^2 \sqrt{4-r^2}\,r\,dr\,d\theta = \frac{\pi}{4}\left[-\frac{1}{3}(4-r^2)^{3/2}\right]_0^2 = \frac{\pi}{4}\cdot\frac{8}{3} = \boxed{\frac{2\pi}{3}}$$
