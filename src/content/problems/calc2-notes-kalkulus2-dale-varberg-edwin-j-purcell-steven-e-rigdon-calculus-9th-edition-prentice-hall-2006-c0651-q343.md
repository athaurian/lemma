---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q343"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 343
question_label: "13.2 Exercise 40"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q343.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 693)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\displaystyle\int_0^{\sqrt{3}}\int_0^1 \frac{8x}{(x^2+y^2+1)^2}\,dy\,dx$. Hint: Reverse the order of integration.

## Hint

The region is the rectangle $0\le x\le\sqrt{3}$, $0\le y\le 1$. After reversing, the inner integral in $x$ has the form $\int 8x\,(x^2+y^2+1)^{-2}\,dx$.

## Solution

The region is the rectangle $R=[0,\sqrt{3}]\times[0,1]$, so reversing the order gives
$$\int_0^1\int_0^{\sqrt{3}} \frac{8x}{(x^2+y^2+1)^2}\,dx\,dy.$$
For fixed $y$, substitute $u=x^2+y^2+1$, $du=2x\,dx$:
$$\int_0^{\sqrt{3}} \frac{8x}{(x^2+y^2+1)^2}\,dx = \left[-\frac{4}{x^2+y^2+1}\right]_0^{\sqrt{3}} = \frac{4}{y^2+1}-\frac{4}{y^2+4}.$$
Then
$$\int_0^1\left(\frac{4}{y^2+1}-\frac{4}{y^2+4}\right)dy = 4\arctan(1)-2\arctan\left(\frac{1}{2}\right) = \pi-2\arctan\left(\frac{1}{2}\right).$$
Since $\arctan\frac{1}{2}+\arctan 2 = \frac{\pi}{2}$, this also equals $2\arctan 2$.
