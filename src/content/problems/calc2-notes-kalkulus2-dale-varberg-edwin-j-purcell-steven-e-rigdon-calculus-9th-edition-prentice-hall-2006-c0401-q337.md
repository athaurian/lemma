---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q337"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 37
question_label: "7.5 Exercise 37"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q337.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{2x^3+5x^2+16x}{x^5+8x^3+16x} \, dx$$

## Hint

Cancel $x$ first, then decompose the repeated quadratic $(x^2+4)^2$ into $\frac{Ax+B}{x^2+4}+\frac{Cx+D}{(x^2+4)^2}$.

## Solution

Cancel the common factor $x$:

$$\frac{2x^3+5x^2+16x}{x^5+8x^3+16x} = \frac{2x^2+5x+16}{x^4+8x^2+16} = \frac{2x^2+5x+16}{(x^2+4)^2}.$$

The repeated irreducible quadratic needs two terms:

$$\frac{2x^2+5x+16}{(x^2+4)^2} = \frac{Ax+B}{x^2+4} + \frac{Cx+D}{(x^2+4)^2}.$$

Multiplying by $(x^2+4)^2$:

$$2x^2+5x+16 = (Ax+B)(x^2+4) + Cx + D = Ax^3+Bx^2+(4A+C)x+(4B+D).$$

Equating coefficients:

$$A = 0, \quad B = 2, \quad 4A+C = 5 \;\Rightarrow\; C = 5, \quad 4B+D = 16 \;\Rightarrow\; D = 8.$$

Thus

$$\frac{2x^2+5x+16}{(x^2+4)^2} = \frac{2}{x^2+4} + \frac{5x+8}{(x^2+4)^2}.$$

Integrate each piece:

$$\int \frac{2\,dx}{x^2+4} = \arctan\frac{x}{2}, \qquad \int \frac{5x\,dx}{(x^2+4)^2} = -\frac{5}{2(x^2+4)},$$

and with $x = 2\tan\theta$ (or the reduction formula) ,

$$\int \frac{8\,dx}{(x^2+4)^2} = \frac{x}{x^2+4} + \frac{1}{2}\arctan\frac{x}{2}.$$

Adding the pieces:

$$\int \frac{2x^3+5x^2+16x}{x^5+8x^3+16x} \, dx = \frac{3}{2}\arctan\frac{x}{2} + \frac{x}{x^2+4} - \frac{5}{2(x^2+4)} + C$$

$$\boxed{\frac{3}{2}\arctan\frac{x}{2} + \frac{x}{x^2+4} - \frac{5}{2(x^2+4)} + C}$$
