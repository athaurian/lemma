---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q016"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 63
question_label: "7.2 Exercise 63"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q016.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Problems 56 and 57 to derive

$$\int x^4 \cos 3x \, dx = \frac{1}{3}x^4 \sin 3x + \frac{4}{9}x^3 \cos 3x - \frac{4}{9}x^2 \sin 3x - \frac{8}{27}x \cos 3x + \frac{8}{81}\sin 3x + C$$

## Hint

Write $A_n = \int x^n \cos 3x \, dx$ and $B_n = \int x^n \sin 3x \, dx$, then use $A_n = \frac{x^n \sin 3x}{3} - \frac{n}{3}B_{n-1}$ and $B_n = -\frac{x^n \cos 3x}{3} + \frac{n}{3}A_{n-1}$.

## Solution

Let $A_n = \int x^n \cos 3x \, dx$ and $B_n = \int x^n \sin 3x \, dx$. From Problems 56 and 57 with $\beta = 3$:

$$A_n = \frac{x^n \sin 3x}{3} - \frac{n}{3}B_{n-1}, \qquad B_n = -\frac{x^n \cos 3x}{3} + \frac{n}{3}A_{n-1}.$$

With $A_0 = \frac{\sin 3x}{3}$ and $B_0 = -\frac{\cos 3x}{3}$:

$$A_1 = \frac{x\sin 3x}{3} + \frac{\cos 3x}{9}, \qquad B_1 = -\frac{x\cos 3x}{3} + \frac{\sin 3x}{9},$$

$$A_2 = \frac{x^2\sin 3x}{3} - \frac{2}{3}B_1 = \frac{x^2\sin 3x}{3} + \frac{2x\cos 3x}{9} - \frac{2\sin 3x}{27},$$

$$B_2 = -\frac{x^2\cos 3x}{3} + \frac{2}{3}A_1 = -\frac{x^2\cos 3x}{3} + \frac{2x\sin 3x}{9} + \frac{2\cos 3x}{27},$$

$$A_3 = \frac{x^3\sin 3x}{3} - B_2 = \frac{x^3\sin 3x}{3} + \frac{x^2\cos 3x}{3} - \frac{2x\sin 3x}{9} - \frac{2\cos 3x}{27},$$

$$B_3 = -\frac{x^3\cos 3x}{3} + A_2 = -\frac{x^3\cos 3x}{3} + \frac{x^2\sin 3x}{3} + \frac{2x\cos 3x}{9} - \frac{2\sin 3x}{27}.$$

Finally,

$$A_4 = \frac{x^4\sin 3x}{3} - \frac{4}{3}B_3 = \frac{x^4\sin 3x}{3} + \frac{4x^3\cos 3x}{9} - \frac{4x^2\sin 3x}{9} - \frac{8x\cos 3x}{27} + \frac{8\sin 3x}{81},$$

that is,

$$\boxed{\int x^4 \cos 3x \, dx = \frac{1}{3}x^4 \sin 3x + \frac{4}{9}x^3 \cos 3x - \frac{4}{9}x^2 \sin 3x - \frac{8}{27}x \cos 3x + \frac{8}{81}\sin 3x + C}.$$

