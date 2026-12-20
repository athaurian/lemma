---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q323"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 323
question_label: "13.2 Exercise 20"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q323.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 17-20, evaluate the indicated double integral over $R$.

20. $\displaystyle\iint_R xy\sqrt{1+x^2}\,dA$; $R=\{(x,y):0\le x\le \sqrt{3},\ 1\le y\le 2\}$

## Hint

The integrand is a product, so the integral factors into an $x$-integral and a $y$-integral.

## Solution

The rectangle has constant limits, so
$$\iint_R xy\sqrt{1+x^2}\,dA = \left(\int_0^{\sqrt{3}} x\sqrt{1+x^2}\,dx\right)\left(\int_1^2 y\,dy\right).$$
The $y$-integral is $\frac{3}{2}$. For the $x$-integral, substitute $u=1+x^2$, $du=2x\,dx$:
$$\int_0^{\sqrt{3}} x\sqrt{1+x^2}\,dx = \frac{1}{2}\left[\frac{2}{3}(1+x^2)^{3/2}\right]_0^{\sqrt{3}} = \frac{1}{3}(8-1) = \frac{7}{3}.$$
Hence the value is $\frac{7}{3}\cdot\frac{3}{2} = \frac{7}{2}$.
