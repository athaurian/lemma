---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q126"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 22
question_label: "13.7 Exercise 22"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q126.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 21-28, use triple iterated integrals to find the indicated quantities.

Volume of the solid in the first octant bounded by the elliptic cylinder $y^2+64z^2=4$ and the plane $y=x$

## Hint

In the $yz$-plane the base is a quarter ellipse: $0\le y\le 2$, $0\le z\le\frac{1}{8}\sqrt{4-y^2}$. For each point $0\le x\le y$.

## Solution

The base in the $yz$-plane is the quarter of the ellipse $y^2+64z^2=4$, that is $0\le y\le 2$, $0\le z\le\frac{1}{8}\sqrt{4-y^2}$. The plane $y=x$ gives $0\le x\le y$, so $$V = \int_0^2\int_0^{\frac{1}{8}\sqrt{4-y^2}} y\,dz\,dy = \frac{1}{8}\int_0^2 y\sqrt{4-y^2}\,dy = \frac{1}{8}\cdot\frac{8}{3} = \boxed{\frac{1}{3}}$$
