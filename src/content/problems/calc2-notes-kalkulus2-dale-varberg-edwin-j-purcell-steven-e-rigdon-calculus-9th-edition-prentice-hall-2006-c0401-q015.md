---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q015"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 62
question_label: "7.2 Exercise 62"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q015.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Problem 55 to derive

$$\int x^4 e^{3x}\,dx = \frac{1}{3}x^4 e^{3x} - \frac{4}{9}x^3 e^{3x} + \frac{4}{9}x^2 e^{3x} - \frac{8}{27}x e^{3x} + \frac{8}{81}e^{3x} + C$$

## Hint

Apply the reduction formula $I_n = \frac{x^n e^{3x}}{3} - \frac{n}{3}I_{n-1}$ for $n = 4, 3, 2, 1$, starting from $I_0 = \frac{e^{3x}}{3}$.

## Solution

From Problem 55 with $\beta = 3$, let $I_n = \int x^n e^{3x}dx$. Then

$$I_n = \frac{x^n e^{3x}}{3} - \frac{n}{3}I_{n-1}, \qquad I_0 = \int e^{3x}dx = \frac{e^{3x}}{3}.$$

Applying the formula repeatedly:

$$I_1 = \frac{x e^{3x}}{3} - \frac{1}{3}I_0 = \frac{x e^{3x}}{3} - \frac{e^{3x}}{9},$$

$$I_2 = \frac{x^2 e^{3x}}{3} - \frac{2}{3}I_1 = \frac{x^2 e^{3x}}{3} - \frac{2x e^{3x}}{9} + \frac{2e^{3x}}{27},$$

$$I_3 = \frac{x^3 e^{3x}}{3} - I_2 = \frac{x^3 e^{3x}}{3} - \frac{x^2 e^{3x}}{3} + \frac{2x e^{3x}}{9} - \frac{2e^{3x}}{27},$$

$$I_4 = \frac{x^4 e^{3x}}{3} - \frac{4}{3}I_3 = \frac{x^4 e^{3x}}{3} - \frac{4x^3 e^{3x}}{9} + \frac{4x^2 e^{3x}}{9} - \frac{8x e^{3x}}{27} + \frac{8e^{3x}}{81}.$$

Hence

$$\boxed{\int x^4 e^{3x}\,dx = \frac{1}{3}x^4 e^{3x} - \frac{4}{9}x^3 e^{3x} + \frac{4}{9}x^2 e^{3x} - \frac{8}{27}x e^{3x} + \frac{8}{81}e^{3x} + C}.$$

