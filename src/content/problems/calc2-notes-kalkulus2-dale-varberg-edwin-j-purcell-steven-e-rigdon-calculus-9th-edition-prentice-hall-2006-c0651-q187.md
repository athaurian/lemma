---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q187"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 187
question_label: "12.9 Exercise 33"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q187.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

33. Drawing surfaces and level curves, plus using a little common sense, can allow us to solve some constrained extremum problems. Solve the following, which are based on the functions of Figures 6 through 9 of Section 12.1.

Minimize $z=x-x^{3}/8-y^{2}/3$ subject to
$$x^{2}/16+y^{2}=1.$$

## Hint

The constraint gives $y^{2}=1-\frac{x^{2}}{16}$, so $z$ becomes a cubic in $x$ on $[-4,4]$. Compare the critical points with the endpoints.

## Solution

On the ellipse $y^{2}=1-\frac{x^{2}}{16}$ with $-4\le x\le 4$, so
$$z=x-\frac{x^{3}}{8}-\frac13+\frac{x^{2}}{48}.$$
Then
$$z'=1-\frac{3x^{2}}{8}+\frac{x}{24}=0\ \Longrightarrow\ 9x^{2}-x-24=0,$$
whose roots are $x=\frac{1\pm\sqrt{865}}{18}$, that is $x\approx 1.6895$ and $x\approx -1.5784$. At these points $z\approx 0.813$ and $z\approx -1.368$.

At the endpoints $x=\pm 4$, $y=0$:
$$z(4)=4-8=-4,\qquad z(-4)=-4+8=4.$$
The **minimum is $-4$**, at $(4,0)$ (and the maximum on the ellipse is $4$ at $(-4,0)$).
