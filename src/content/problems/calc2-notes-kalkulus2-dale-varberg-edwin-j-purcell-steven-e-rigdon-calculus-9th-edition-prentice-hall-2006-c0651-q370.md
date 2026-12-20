---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q370"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 370
question_label: "13.3 Exercise 25"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q370.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-32, sketch the indicated solid. Then find its volume by an iterated integration.

25. Solid in the first octant bounded by the surface $9x^{2}+4y^{2}=36$ and the plane $9x+4y-6z=0$

## Hint

The base is a quarter of the ellipse $9x^{2}+4y^{2}\le 36$, and $z=\frac{3x}{2}+\frac{2y}{3}$.

## Solution

The base in the first octant is the quarter of the ellipse $9x^{2}+4y^{2}\le 36$, and the roof is $z=\frac{9x+4y}{6}$. Using $x=2r\cos\theta$, $y=3r\sin\theta$ with $0\le r\le 1$, $0\le\theta\le\pi/2$ (area element $6r\,dr\,d\theta$):
$$V=\iint_{S}\frac{9x+4y}{6}dA=\int_{0}^{\pi/2}\int_{0}^{1}\left(3r\cos\theta+2r\sin\theta\right)6r\,dr\,d\theta=\int_{0}^{\pi/2}\left(6\cos\theta+4\sin\theta\right)d\theta=10.$$
Indeed, $\iint_S x\,dA=4$ and $\iint_S y\,dA=6$, so $V=\frac{9(4)+4(6)}{6}=10$.
