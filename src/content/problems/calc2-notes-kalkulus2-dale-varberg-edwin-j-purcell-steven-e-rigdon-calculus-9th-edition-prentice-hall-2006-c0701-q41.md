---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q41"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 2
question_label: "13.5 Exercise 2"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q41.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, find the mass $m$ and center of mass $(\bar{x},\bar{y})$ of the lamina bounded by the given curves and with the indicated density.

$y=0$, $y=\sqrt{4-x^2}$; $\delta(x,y)=y$

## Hint

The lamina is the upper half of the disk of radius $2$ centered at the origin.

## Solution

$$m=\int_{-2}^{2}\int_0^{\sqrt{4-x^2}} y\,dy\,dx = \frac{1}{2}\int_{-2}^{2}(4-x^2)\,dx = \frac{16}{3}$$ By symmetry $\bar{x}=0$. $$M_x=\int_{-2}^{2}\int_0^{\sqrt{4-x^2}} y^2\,dy\,dx = \frac{1}{3}\int_{-2}^{2}(4-x^2)^{3/2}\,dx = 2\pi$$ (with $x=2\sin\varphi$, $(4-x^2)^{3/2}=8\cos^3\varphi$). Hence $\bar{y}=\frac{2\pi}{16/3}=\boxed{\frac{3\pi}{8}}$.
