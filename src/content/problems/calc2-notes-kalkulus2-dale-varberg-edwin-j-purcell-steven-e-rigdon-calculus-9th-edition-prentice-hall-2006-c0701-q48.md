---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q48"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 9
question_label: "13.5 Exercise 9"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q48.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, find the mass $m$ and center of mass $(\bar{x},\bar{y})$ of the lamina bounded by the given curves and with the indicated density.

$r=1$, $r=2$, $\theta=0$, $\theta=\pi$, $(0\le\theta\le\pi)$; $\delta(r,\theta)=1/r$

## Hint

Over the half-annulus $\delta\,dA = \frac{1}{r}\cdot r\,dr\,d\theta = dr\,d\theta$.

## Solution

Here $\delta\,dA = dr\,d\theta$ over $1\le r\le 2$, $0\le\theta\le\pi$: $$m=\int_0^{\pi}\int_1^2 dr\,d\theta = \pi$$ $$M_y=\int_0^{\pi}\int_1^2 r\cos\theta\,dr\,d\theta = \left(\int_0^{\pi}\cos\theta\,d\theta\right)\cdot\frac{3}{2} = 0, \qquad M_x = \left(\int_0^{\pi}\sin\theta\,d\theta\right)\cdot\frac{3}{2} = 3$$ $$\bar{x}=0, \qquad \bar{y}=\boxed{\frac{3}{\pi}}$$
