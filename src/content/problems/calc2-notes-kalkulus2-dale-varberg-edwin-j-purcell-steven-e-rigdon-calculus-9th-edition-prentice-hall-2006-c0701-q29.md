---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q29"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 29
question_label: "13.4 Exercise 29"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Switch to rectangular coordinates and then evaluate

$$\int_{3\pi/4}^{4\pi/3}\int_0^{-5\sec\theta} r^3\sin^2\theta\,dr\,d\theta$$

## Hint

Since $r^3\sin^2\theta\,dr\,d\theta = (r\sin\theta)^2\,r\,dr\,d\theta = y^2\,dA$, the region is a triangle capped by the line $x=-5$.

## Solution

Because $r\sin\theta=y$ and $r\,dr\,d\theta=dA$, the integral is $\iint_R y^2\,dA$. The upper limit $r=-5\sec\theta$ means $r\cos\theta=x=-5$, so $R$ is the triangle with vertices $(0,0)$, $(-5,5)$ (on the ray $\theta=3\pi/4$, where $y=-x$) and $(-5,-5\sqrt{3})$ (on the ray $\theta=4\pi/3$, where $y=\sqrt{3}x$). Then $$\iint_R y^2\,dA = \int_{-5}^{0}\int_{\sqrt{3}x}^{-x} y^2\,dy\,dx = \frac{1}{3}\int_{-5}^0\left[(-x)^3-(\sqrt{3}x)^3\right]dx = -\frac{1+3\sqrt{3}}{3}\int_{-5}^0 x^3\,dx$$ $$= -\frac{1+3\sqrt{3}}{3}\left(-\frac{625}{4}\right) = \boxed{\frac{625(1+3\sqrt{3})}{12}}$$
