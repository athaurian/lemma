---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q20"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 20
question_label: "3.7 Exercise 20"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-20, approximate the values of $x$ that give maximum and minimum values of the function on the indicated intervals.

$$f(x) = x^2\sin\frac{x}{2}; \quad [0, 4\pi]$$

## Hint

Extreme values occur at endpoints or where $f'(x) = 0$; use Newton's Method on the derivative.

## Solution

By the product and chain rules,
$$f'(x) = 2x\sin\frac{x}{2} + \frac{x^2}{2}\cos\frac{x}{2} = x\left(2\sin\frac{x}{2} + \frac{x}{2}\cos\frac{x}{2}\right).$$
On $(0, 4\pi)$ the critical points satisfy $\tan\frac{x}{2} = -\frac{x}{4}$. Applying Newton's Method gives
$$x \approx 4.57786 \quad\text{and}\quad x \approx 10.17397.$$
Evaluating, $f(0) = 0$, $f(4\pi) = 0$, and
$$f(4.57786) \approx 15.78121,\quad f(10.17397) \approx -96.33184.$$
So:
- maximum at $\boxed{x \approx 4.57786}$ (value $\approx 15.78121$),
- minimum at $\boxed{x \approx 10.17397}$ (value $\approx -96.33184$).
