---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q92"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.8 - Antiderivatives"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 53
question_label: "3.8 Exercise 53"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q92.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 212)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Some software packages can evaluate indefinite integrals. Use your software on each of the following.

(a) $$\int 6\sin(3(x - 2))\,dx$$

(b) $$\int \sin^3\left(\frac{x}{6}\right) dx$$

(c) $$\int \left(x^2\cos 2x + x\sin 2x\right) dx$$

## Hint

For (b) use $u = \cos(x/6)$; for (c) notice the derivative of $\frac{x^2}{2}\sin 2x$.

## Solution

**(a)** $\int 6\sin(3(x-2))\,dx = \boxed{-2\cos(3(x-2)) + C}$.

**(b)** With $u = \cos(x/6)$, $du = -\frac16\sin(x/6)\,dx$:
$$\int \sin^3\left(\frac x6\right)dx = \int (1 - u^2)\left(-6\,du\right) = -6u + 2u^3 + C = \boxed{-6\cos\frac x6 + 2\cos^3\frac x6 + C}.$$

**(c)** Since $\frac{d}{dx}\left[\frac{x^2}{2}\sin 2x\right] = x\sin 2x + x^2\cos 2x$,
$$\int \left(x^2\cos 2x + x\sin 2x\right)dx = \boxed{\frac{x^2}{2}\sin 2x + C}.$$
