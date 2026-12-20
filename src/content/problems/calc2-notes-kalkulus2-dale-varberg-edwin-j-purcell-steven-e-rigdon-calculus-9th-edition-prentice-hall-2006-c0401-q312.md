---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q312"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 12
question_label: "7.5 Exercise 12"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q312.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 419)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

*In Problems 1-40, use the method of partial fraction decomposition to perform the required integration.*

$$\int \frac{5-x}{x^2-x(\pi+4)+4\pi} \, dx$$

## Hint

Treat $\pi$ as an ordinary constant and factor $x^2-x(\pi+4)+4\pi = (x-4)(x-\pi)$.

## Solution

Factor the denominator:

$$x^2-x(\pi+4)+4\pi = (x-4)(x-\pi).$$

Set up the partial fractions:

$$\frac{5-x}{(x-4)(x-\pi)} = \frac{A}{x-4} + \frac{B}{x-\pi}.$$

Multiplying by $(x-4)(x-\pi)$ gives $5-x = A(x-\pi) + B(x-4)$. Substituting $x=4$ and $x=\pi$:

$$A = \frac{1}{4-\pi}, \qquad B = \frac{5-\pi}{\pi-4} = \frac{\pi-5}{4-\pi}.$$

Integrate term by term:

$$\int \frac{5-x}{x^2-x(\pi+4)+4\pi} \, dx = \frac{1}{4-\pi}\ln|x-4| + \frac{\pi-5}{4-\pi}\ln|x-\pi| + C$$

$$\boxed{\frac{1}{4-\pi}\ln|x-4| + \frac{\pi-5}{4-\pi}\ln|x-\pi| + C}$$
