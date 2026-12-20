---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q130"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 26
question_label: "13.7 Exercise 26"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q130.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 21-28, use triple iterated integrals to find the indicated quantities.

Center of mass of the solid bounded by the cylinder $x^2+y^2=9$ and the planes $z=0$ and $z=4$ if the density is proportional to the square of the distance from the origin

## Hint

With $\delta=k(r^2+z^2)$ the solid is symmetric about the $z$-axis, so $\bar x=\bar y=0$.

## Solution

With $\delta=k(x^2+y^2+z^2)=k(r^2+z^2)$ over $0\le r\le 3$, $0\le z\le 4$, the solid is symmetric about the $z$-axis, so $\bar x=\bar y=0$. $$m = k\int_0^{2\pi}\int_0^3\int_0^4 (r^2+z^2)\,r\,dz\,dr\,d\theta = 354\pi k$$ $$M_z = k\int_0^{2\pi}\int_0^3\int_0^4 z(r^2+z^2)\,r\,dz\,dr\,d\theta = 900\pi k$$ $$\bar z = \frac{900\pi k}{354\pi k} = \boxed{\frac{150}{59}}$$
