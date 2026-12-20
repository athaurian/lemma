---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q328"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 328
question_label: "13.2 Exercise 25"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q328.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-28, sketch the solid whose volume is the indicated iterated integral.

25. $\displaystyle\int_0^1\int_0^2 \frac{x}{2}\,dx\,dy$

## Hint

Read the inner limits as $x\in[0,2]$ and the outer limits as $y\in[0,1]$: the solid lies under the plane $z=x/2$ over that rectangle.

## Solution

The inner limits give $0\le x\le 2$ and the outer limits give $0\le y\le 1$, so the base is the rectangle $R=[0,2]\times[0,1]$. The integrand $x/2$ is the height, so the solid is bounded above by the plane $z=x/2$, below by $R$, and laterally by the vertical planes over the sides of $R$. It is a wedge whose height is $0$ along $x=0$ and rises to $z=1$ along $x=2$. Its volume is
$$\int_0^1\int_0^2 \frac{x}{2}\,dx\,dy = \left(\int_0^2 \frac{x}{2}\,dx\right)\left(\int_0^1 dy\right) = 1\cdot 1 = 1.$$
