---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q031"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 78
question_label: "7.2 Exercise 78"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q031.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 402)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that you want to evaluate the integral

$$\int e^{5x}(4\cos 7x + 6\sin 7x)\,dx$$

and you know from experience that the result will be of the form $e^{5x}(C_1\cos 7x + C_2\sin 7x) + C_3$. Compute $C_1$ and $C_2$ by differentiating the result and setting it equal to the integrand.

## Hint

Differentiate $e^{5x}(C_1\cos 7x + C_2\sin 7x)$, collect the $\cos 7x$ and $\sin 7x$ coefficients, and equate them to $4$ and $6$.

## Solution

Differentiating $F = e^{5x}(C_1\cos 7x + C_2\sin 7x)$,

$$F' = e^{5x}\left[(5C_1 + 7C_2)\cos 7x + (5C_2 - 7C_1)\sin 7x\right].$$

Setting $F'$ equal to $e^{5x}(4\cos 7x + 6\sin 7x)$ gives the system

$$5C_1 + 7C_2 = 4, \qquad -7C_1 + 5C_2 = 6.$$

Solving: multiply the first equation by $5$ and the second by $7$,

$$25C_1 + 35C_2 = 20, \qquad -49C_1 + 35C_2 = 42.$$

Subtracting gives $74C_1 = -22$, so $C_1 = -\frac{11}{37}$. Then $7C_2 = 4 - 5C_1 = 4 + \frac{55}{37} = \frac{203}{37}$, so $C_2 = \frac{29}{37}$.

$$\boxed{C_1 = -\frac{11}{37}, \qquad C_2 = \frac{29}{37}}$$

