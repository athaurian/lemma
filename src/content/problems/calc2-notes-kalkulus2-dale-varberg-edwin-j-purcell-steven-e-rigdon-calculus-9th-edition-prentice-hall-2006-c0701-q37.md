---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q37"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 37
question_label: "13.4 Exercise 37"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q37.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that

$$\int_0^{\infty}\int_0^{\infty}\frac{1}{(1+x^2+y^2)^2}\,dy\,dx = \frac{\pi}{4}$$

## Hint

Use polar coordinates in the first quadrant and $u=1+r^2$.

## Solution

In the first quadrant $x,y\ge 0$ means $0\le\theta\le\pi/2$ and $0\le r<\infty$. With $u=1+r^2$, $du=2r\,dr$, $$\int_0^{\infty}\int_0^{\infty}\frac{dy\,dx}{(1+x^2+y^2)^2} = \int_0^{\pi/2}\int_0^{\infty}\frac{r\,dr\,d\theta}{(1+r^2)^2} = \frac{\pi}{2}\int_1^{\infty}\frac{du}{2u^2} = \frac{\pi}{2}\cdot\frac{1}{2} = \boxed{\frac{\pi}{4}}$$
