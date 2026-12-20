---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q015"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 15
question_label: "14.3 Exercise 15"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q015.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 13-20, show that the given line integral is independent of path (use Theorem C) and then evaluate the integral (either by choosing a convenient path or, if you prefer, by finding a potential function $f$ and applying Theorem A).

$\displaystyle\int_{(2,1)}^{(6,3)} \frac{x^3}{(x^4 + y^4)^2}\,dx + \frac{y^3}{(x^4 + y^4)^2}\,dy$

## Hint

Both numerators are one quarter of the derivative of $x^4 + y^4$. Guess $f = -\frac{1}{4(x^4+y^4)}$.

## Solution

With $M = \dfrac{x^3}{(x^4 + y^4)^2}$ and $N = \dfrac{y^3}{(x^4 + y^4)^2}$,
$$\frac{\partial M}{\partial y} = -\frac{8x^3y^3}{(x^4 + y^4)^3} = \frac{\partial N}{\partial x},$$
so the integral is independent of path. Since
$$\frac{\partial}{\partial x}\left(\frac{-1}{4(x^4 + y^4)}\right) = \frac{x^3}{(x^4 + y^4)^2}, \qquad \frac{\partial}{\partial y}\left(\frac{-1}{4(x^4 + y^4)}\right) = \frac{y^3}{(x^4 + y^4)^2},$$
take $f(x, y) = -\dfrac{1}{4(x^4 + y^4)}$. Then
$$\int_{(2,1)}^{(6,3)} = f(6, 3) - f(2, 1) = -\frac{1}{4(1377)} + \frac{1}{4(17)} = \frac{80}{5508} = \boxed{\frac{20}{1377}}.$$
