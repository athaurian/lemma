---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q102"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 27
question_label: "13.6 Exercise 27"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q102.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 714)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-28, find the surface area of the given surface. If an integral cannot be evaluated using the Second Fundamental Theorem of Calculus, then use the Parabolic Rule with $n=10$.

The paraboloid $z=x^2+y^2$ over the region

(a) in the first quadrant and inside the circle $x^2+y^2=9$

(b) inside the triangle with vertices $(0,0)$, $(3,0)$, $(0,3)$

## Hint

The area element is $\sqrt{1+4r^2}\,r\,dr\,d\theta$. In (b) the radial limit is $r=3/(\cos\theta+\sin\theta)$ and the outer integral needs the Parabolic Rule.

## Solution

Here $\sqrt{1+z_x^2+z_y^2}=\sqrt{1+4r^2}$.

(a) First quadrant, $r\le 3$: $$A = \int_0^{\pi/2}\int_0^3\sqrt{1+4r^2}\,r\,dr\,d\theta = \frac{\pi}{2}\cdot\frac{1}{12}\left(37\sqrt{37}-1\right) = \boxed{\frac{\pi(37\sqrt{37}-1)}{24} \approx 29.33}$$

(b) The triangle is $\theta\in[0,\pi/2]$, $r\le 3/(\cos\theta+\sin\theta)$: $$A = \frac{1}{12}\int_0^{\pi/2}\left[\left(1+\frac{36}{(\cos\theta+\sin\theta)^2}\right)^{3/2}-1\right]d\theta \approx \boxed{15.42}$$ The Parabolic Rule with $n=10$ gives $15.43$.
