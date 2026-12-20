---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q104"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 29
question_label: "13.6 Exercise 29"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q104.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 714)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Six surfaces are given below. Without performing any integration, rank the surfaces in order of their surface area from smallest to largest. *Hint:* There may be some "ties."

(a) The paraboloid $z=x^2+y^2$ over the region in the first quadrant and inside the circle $x^2+y^2=1$

(b) The hyperbolic paraboloid $z=x^2-y^2$ over the region in the first quadrant and inside the circle $x^2+y^2=1$

(c) The paraboloid $z=x^2+y^2$ over the region inside the rectangle with vertices $(0,0)$, $(1,0)$, $(1,1)$, and $(0,1)$

(d) The hyperbolic paraboloid $z=x^2-y^2$ over the region inside the rectangle with vertices $(0,0)$, $(1,0)$, $(1,1)$, and $(0,1)$

(e) The paraboloid $z=x^2+y^2$ over the region inside the triangle with vertices $(0,0)$, $(1,0)$, and $(0,1)$

(f) The hyperbolic paraboloid $z=x^2-y^2$ over the region inside the triangle with vertices $(0,0)$, $(1,0)$, and $(0,1)$

## Hint

For both paraboloids the area element is $\sqrt{1+4x^2+4y^2}\,dA = \sqrt{1+4r^2}\,r\,dr\,d\theta$, so only the region matters. The triangle and the quarter disk both lie in the unit square, and the integrand increases with $r$.

## Solution

For $z=x^2+y^2$ and for $z=x^2-y^2$ the area element is the same: $\sqrt{1+4x^2+4y^2}\,dA = \sqrt{1+4r^2}\,r\,dr\,d\theta$. Hence (a)=(b), (c)=(d) and (e)=(f), and only the three regions matter. All three regions lie in the unit square, where the integrand is $\ge 1$ and increases with $r$. The triangle is the smallest region, the quarter disk is contained in the square, so $$\text{(e)=(f)} < \text{(a)=(b)} < \text{(c)=(d)}$$ Numerically: triangle $\approx 0.751$, quarter disk $\approx 1.333$, square $\approx 1.862$.
