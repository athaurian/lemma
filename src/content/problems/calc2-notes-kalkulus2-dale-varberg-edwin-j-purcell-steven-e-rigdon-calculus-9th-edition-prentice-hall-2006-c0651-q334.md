---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q334"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 334
question_label: "13.2 Exercise 31"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q334.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 693)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 29-32, find the volume of the given solid. First, sketch the solid; then estimate its volume; finally, determine its exact volume.

31. Solid between $z=x^2+y^2+2$ and $z=1$ and lying above $R=\{(x,y):-1\le x\le 1,\ 0\le y\le 1\}$

## Hint

Since $x^2+y^2+2\ge 1$, the height of the solid at $(x,y)$ is $(x^2+y^2+2)-1 = x^2+y^2+1$.

## Solution

The upper surface $z=x^2+y^2+2$ lies at least $1$ unit above the lower surface $z=1$, so the height over $R$ is $x^2+y^2+1$.

Estimate: over $R$ this height ranges from $1$ to $3$, with average about $\frac{5}{3}$, and the area of $R$ is $2$, so the volume is about $\frac{10}{3}\approx 3.3$.

Exact:
$$\iint_R (x^2+y^2+1)\,dA = \int_0^1\int_{-1}^1 (x^2+y^2+1)\,dx\,dy = \int_0^1\left(\frac{2}{3}+2y^2+2\right)dy = \frac{2}{3}+\frac{2}{3}+2 = \frac{10}{3}.$$
