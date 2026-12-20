---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q096"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 56
question_label: "9.9 Exercise 56"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q096.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

The author of a biology text claimed that the smallest positive solution to $x = 1-e^{-(1+k)x}$ is approximately $x = 2k$, provided $k$ is very small. Show how she reached this conclusion and check it for $k = 0.01$.

## Hint

Replace $e^{-(1+k)x}$ by its Maclaurin polynomial of order 2, $1-(1+k)x+\frac{(1+k)^2x^2}{2}$, and solve the resulting quadratic for the positive root.

## Solution

For small $x$,

$$e^{-(1+k)x}\approx 1-(1+k)x+\frac{(1+k)^2x^2}{2},$$

so the equation becomes

$$x\approx(1+k)x-\frac{(1+k)^2x^2}{2}.$$

Subtracting $x$ and dividing by $x>0$,

$$0\approx kx-\frac{(1+k)^2x^2}{2}\implies x\approx\frac{2k}{(1+k)^2}.$$

For very small $k$, $(1+k)^2\approx 1$ and hence $x\approx 2k$.

Check for $k=0.01$: the formula gives $x\approx\frac{0.02}{1.0201}=0.01961$, and the exact smallest positive root of $x=1-e^{-1.01x}$ is $x\approx 0.0197$. Both are close to $2k=0.02$, so the claim is accurate to within about 2 percent.
