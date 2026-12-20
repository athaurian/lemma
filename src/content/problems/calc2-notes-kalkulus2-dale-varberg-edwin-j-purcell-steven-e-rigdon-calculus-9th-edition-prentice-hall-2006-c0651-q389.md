---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q389"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 389
question_label: "13.3 Exercise 44"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q389.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\displaystyle\iint_{S}x^{2}\,dA$, where $S$ is the region between the ellipse $x^{2}+2y^{2}=4$ and the circle $x^{2}+y^{2}=4$.

## Hint

Subtract the integral over the ellipse from the integral over the circle. For the ellipse use $x=2r\cos\theta$, $y=\sqrt{2}\,r\sin\theta$.

## Solution

The region is inside the circle and outside the ellipse. For the circle of radius $2$, in polar coordinates,
$$\iint x^{2}\,dA=\int_{0}^{2\pi}\int_{0}^{2}r^{2}\cos^{2}\theta\,r\,dr\,d\theta=\pi\cdot 4=4\pi.$$
For the ellipse $x^{2}+2y^{2}\le 4$ use $x=2r\cos\theta$, $y=\sqrt{2}\,r\sin\theta$ with $0\le r\le 1$ and area element $2\sqrt{2}\,r\,dr\,d\theta$:
$$\iint x^{2}\,dA=\int_{0}^{2\pi}\int_{0}^{1}4r^{2}\cos^{2}\theta\cdot 2\sqrt{2}\,r\,dr\,d\theta=8\sqrt{2}\cdot\frac{\pi}{4}=2\sqrt{2}\pi.$$
Hence
$$\iint_{S}x^{2}\,dA=4\pi-2\sqrt{2}\pi=\pi\left(4-2\sqrt{2}\right).$$
