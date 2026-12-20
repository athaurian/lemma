---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q103"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 28
question_label: "13.6 Exercise 28"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q103.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 714)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-28, find the surface area of the given surface. If an integral cannot be evaluated using the Second Fundamental Theorem of Calculus, then use the Parabolic Rule with $n=10$.

The hyperbolic paraboloid $z=y^2-x^2$ over the region

(a) in the first quadrant and inside the circle $x^2+y^2=9$

(b) inside the triangle with vertices $(0,0)$, $(3,0)$, $(0,3)$

## Hint

For $z=y^2-x^2$ the area element is $\sqrt{1+4x^2+4y^2}\,dA$, the same as for the paraboloid of Problem 27 in polar coordinates.

## Solution

Here $z_x=-2x$, $z_y=2y$, so $\sqrt{1+z_x^2+z_y^2}=\sqrt{1+4x^2+4y^2}=\sqrt{1+4r^2}$, exactly the integrand of Problem 27.

(a) $$A = \int_0^{\pi/2}\int_0^3\sqrt{1+4r^2}\,r\,dr\,d\theta = \boxed{\frac{\pi(37\sqrt{37}-1)}{24} \approx 29.33}$$

(b) $$A = \frac{1}{12}\int_0^{\pi/2}\left[\left(1+\frac{36}{(\cos\theta+\sin\theta)^2}\right)^{3/2}-1\right]d\theta \approx \boxed{15.42}$$ (Parabolic Rule with $n=10$: $15.43$.)
