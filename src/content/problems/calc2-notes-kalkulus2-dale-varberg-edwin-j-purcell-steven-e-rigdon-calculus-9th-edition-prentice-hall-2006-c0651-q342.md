---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q342"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 342
question_label: "13.2 Exercise 39"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q342.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 693)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 37-39, evaluate each iterated integral.

39. $\displaystyle\int_{-2}^2\int_{-1}^1 [x^2]|y^3|\,dy\,dx$

## Hint

Split the $x$-range where $[x^2]$ is constant: $[x^2]=k$ for $\sqrt{k}\le |x|<\sqrt{k+1}$.

## Solution

The integrand factors as $[x^2]\cdot|y^3|$, so
$$\int_{-2}^2\int_{-1}^1 [x^2]|y^3|\,dy\,dx = \left(\int_{-2}^2 [x^2]\,dx\right)\left(\int_{-1}^1 |y|^3\,dy\right) = \frac{1}{2}\int_{-2}^2 [x^2]\,dx.$$
For $0\le x\le 2$, $[x^2]=0$ on $[0,1)$, $=1$ on $[1,\sqrt{2})$, $=2$ on $[\sqrt{2},\sqrt{3})$, and $=3$ on $[\sqrt{3},2]$, so
$$\int_0^2 [x^2]\,dx = (\sqrt{2}-1)+2(\sqrt{3}-\sqrt{2})+3(2-\sqrt{3}) = 5-\sqrt{2}-\sqrt{3}.$$
By symmetry $\int_{-2}^2 [x^2]\,dx = 10-2\sqrt{2}-2\sqrt{3}$, and therefore the value is
$$\frac{1}{2}\left(10-2\sqrt{2}-2\sqrt{3}\right) = 5-\sqrt{2}-\sqrt{3}.$$
