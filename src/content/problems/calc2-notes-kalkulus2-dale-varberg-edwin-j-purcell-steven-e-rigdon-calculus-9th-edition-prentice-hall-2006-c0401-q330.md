---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q330"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 30
question_label: "7.5 Exercise 30"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q330.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{1}{x^4-16} \, dx$$

## Hint

Factor $x^4-16$ as a difference of squares twice: $(x^2-4)(x^2+4) = (x-2)(x+2)(x^2+4)$.

## Solution

Factor the denominator:

$$x^4-16 = (x-2)(x+2)(x^2+4).$$

Set up

$$\frac{1}{(x-2)(x+2)(x^2+4)} = \frac{A}{x-2} + \frac{B}{x+2} + \frac{Cx+D}{x^2+4}.$$

Multiplying by the denominator:

$$1 = A(x+2)(x^2+4) + B(x-2)(x^2+4) + (Cx+D)(x^2-4).$$

Substituting $x=2$ gives $1=32A$, so $A=\frac{1}{32}$; $x=-2$ gives $1=-32B$, so $B=-\frac{1}{32}$. Comparing the $x^3$ and constant terms:

$$x^3:\; 0 = A+B+C \;\Rightarrow\; C = 0, \qquad \text{constant}:\; 1 = 8A-8B-4D \;\Rightarrow\; D = -\frac{1}{8}.$$

So

$$\frac{1}{x^4-16} = \frac{1}{32(x-2)} - \frac{1}{32(x+2)} - \frac{1}{8(x^2+4)}.$$

Integrating:

$$\int \frac{1}{x^4-16} \, dx = \frac{1}{32}\ln|x-2| - \frac{1}{32}\ln|x+2| - \frac{1}{16}\arctan\frac{x}{2} + C$$

$$\boxed{\frac{1}{32}\ln|x-2| - \frac{1}{32}\ln|x+2| - \frac{1}{16}\arctan\frac{x}{2} + C}$$
