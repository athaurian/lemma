---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q335"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 35
question_label: "7.5 Exercise 35"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q335.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{x^3-4x}{(x^2+1)^2} \, dt$$

## Hint

The repeated quadratic $(x^2+1)^2$ needs $\frac{Ax+B}{x^2+1}+\frac{Cx+D}{(x^2+1)^2}$; then use $w=x^2+1$.

## Solution

The denominator is the repeated irreducible quadratic $(x^2+1)^2$, so set up

$$\frac{x^3-4x}{(x^2+1)^2} = \frac{Ax+B}{x^2+1} + \frac{Cx+D}{(x^2+1)^2}.$$

Multiplying by $(x^2+1)^2$:

$$x^3-4x = (Ax+B)(x^2+1) + Cx+D = Ax^3+Bx^2+(A+C)x+(B+D).$$

Equating coefficients:

$$A = 1, \quad B = 0, \quad A+C = -4 \;\Rightarrow\; C = -5, \quad D = 0.$$

Thus

$$\frac{x^3-4x}{(x^2+1)^2} = \frac{x}{x^2+1} - \frac{5x}{(x^2+1)^2}.$$

With $w=x^2+1$, $dw=2x\,dx$, both integrals are elementary:

$$\int \frac{x\,dx}{x^2+1} = \frac{1}{2}\ln(x^2+1), \qquad \int \frac{5x\,dx}{(x^2+1)^2} = -\frac{5}{2(x^2+1)}.$$

Therefore

$$\int \frac{x^3-4x}{(x^2+1)^2} \, dx = \frac{1}{2}\ln(x^2+1) + \frac{5}{2(x^2+1)} + C$$

$$\boxed{\frac{1}{2}\ln(x^2+1) + \frac{5}{2(x^2+1)} + C}$$
