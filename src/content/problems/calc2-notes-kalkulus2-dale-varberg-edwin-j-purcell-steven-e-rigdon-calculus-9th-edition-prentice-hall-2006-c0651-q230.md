---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q230"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 230
question_label: "Sample Test Problem 21"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q230.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

If $F(x,y,z)=5x^{2}y/z^{3}$, $x=t^{3/2}+2$, $y=\ln 4t$, and $z=e^{3t}$, find $dF/dt$ in terms of $x$, $y$, $z$, and $t$.

## Hint

Use $F_x=\frac{10xy}{z^{3}}$, $F_y=\frac{5x^{2}}{z^{3}}$, $F_z=-\frac{15x^{2}y}{z^{4}}$, together with $x'=\frac{3}{2}\sqrt{t}$, $y'=\frac{1}{t}$, $z'=3z$.

## Solution

$$\frac{dF}{dt}=F_x x'+F_y y'+F_z z' =\frac{10xy}{z^{3}}\cdot\frac{3}{2}\sqrt{t}+\frac{5x^{2}}{z^{3}}\cdot\frac{1}{t}-\frac{15x^{2}y}{z^{4}}\cdot 3z.$$
Simplifying,
$$\frac{dF}{dt}=\frac{5x}{z^{3}}\left(3y\sqrt{t}+\frac{x}{t}-9xy\right).$$
