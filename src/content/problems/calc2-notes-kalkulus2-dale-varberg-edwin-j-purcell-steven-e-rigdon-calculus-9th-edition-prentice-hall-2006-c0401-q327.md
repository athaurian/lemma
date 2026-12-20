---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q327"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 27
question_label: "7.5 Exercise 27"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q327.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{2x^2+x-8}{x^3+4x} \, dx$$

## Hint

Factor $x^3+4x = x(x^2+4)$: the irreducible quadratic needs a numerator $Bx+C$.

## Solution

Factor the denominator:

$$x^3+4x = x(x^2+4).$$

The factor $x^2+4$ is irreducible over the reals, so set up

$$\frac{2x^2+x-8}{x(x^2+4)} = \frac{A}{x} + \frac{Bx+C}{x^2+4}.$$

Multiplying by $x(x^2+4)$ gives

$$2x^2+x-8 = A(x^2+4) + (Bx+C)x.$$

Substituting $x=0$ gives $-8 = 4A$, so $A=-2$. Comparing the coefficients of $x^2$ and $x$:

$$-2+B = 2 \;\Rightarrow\; B = 4, \qquad C = 1.$$

Thus

$$\frac{2x^2+x-8}{x(x^2+4)} = -\frac{2}{x} + \frac{4x}{x^2+4} + \frac{1}{x^2+4}.$$

Integrate term by term, using $\int \frac{2x\,dx}{x^2+4} = \ln(x^2+4)$ and $\int \frac{dx}{x^2+4} = \frac{1}{2}\arctan\frac{x}{2}$:

$$\int \frac{2x^2+x-8}{x^3+4x} \, dx = -2\ln|x| + 2\ln(x^2+4) + \frac{1}{2}\arctan\frac{x}{2} + C$$

$$\boxed{-2\ln|x| + 2\ln(x^2+4) + \frac{1}{2}\arctan\frac{x}{2} + C}$$
