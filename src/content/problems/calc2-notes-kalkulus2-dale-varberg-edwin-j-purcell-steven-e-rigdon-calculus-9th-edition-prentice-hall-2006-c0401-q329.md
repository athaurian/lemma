---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q329"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 29
question_label: "7.5 Exercise 29"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q329.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{2x^2-3x-36}{(2x-1)(x^2+9)} \, dx$$

## Hint

One linear factor and the irreducible quadratic $x^2+9$, whose numerator is $Bx+C$.

## Solution

Factor the denominator:

$$(2x-1)(x^2+9).$$

The factor $x^2+9$ is irreducible, so set up

$$\frac{2x^2-3x-36}{(2x-1)(x^2+9)} = \frac{A}{2x-1} + \frac{Bx+C}{x^2+9}.$$

Multiplying by the denominator:

$$2x^2-3x-36 = A(x^2+9) + (Bx+C)(2x-1).$$

At $x=\frac{1}{2}$: $\frac{1}{2}-\frac{3}{2}-36 = A\left(\frac{1}{4}+9\right)$, so $-37 = \frac{37}{4}A$ and $A=-4$. Comparing coefficients:

$$x^2:\; 2 = A+2B \;\Rightarrow\; B = 3, \qquad \text{constant}:\; -36 = 9A - C \;\Rightarrow\; C = 0.$$

So

$$\frac{2x^2-3x-36}{(2x-1)(x^2+9)} = -\frac{4}{2x-1} + \frac{3x}{x^2+9}.$$

Integrating:

$$\int \frac{2x^2-3x-36}{(2x-1)(x^2+9)} \, dx = -2\ln|2x-1| + \frac{3}{2}\ln(x^2+9) + C$$

$$\boxed{-2\ln|2x-1| + \frac{3}{2}\ln(x^2+9) + C}$$
