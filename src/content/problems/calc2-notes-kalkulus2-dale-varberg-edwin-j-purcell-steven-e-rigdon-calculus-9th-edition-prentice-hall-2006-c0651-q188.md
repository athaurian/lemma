---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q188"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 188
question_label: "12.9 Exercise 34"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q188.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

34. Drawing surfaces and level curves, plus using a little common sense, can allow us to solve some constrained extremum problems. Solve the following, which are based on the functions of Figures 6 through 9 of Section 12.1.

Maximize $z=xy\exp(-x^{2}-y^{2})$ subject to $xy=2$.

## Hint

The constraint makes $z=2\exp(-(x^{2}+y^{2}))$, and $x^{2}+y^{2}\ge 2|xy|=4$.

## Solution

On $xy=2$,
$$z=2\exp(-x^{2}-y^{2}).$$
Because $x^{2}+y^{2}\ge 2|xy|=4$ (the inequality $(|x|-|y|)^{2}\ge 0$), and $e^{-u}$ is decreasing,
$$z\le 2e^{-4},$$
with equality when $x^{2}=y^{2}=2$. Since $xy=2$, the points are $(\sqrt2,\sqrt2)$ and $(-\sqrt2,-\sqrt2)$.

The maximum is $2e^{-4}$.
