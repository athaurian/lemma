---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q19"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 19
question_label: "3.7 Exercise 19"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-20, approximate the values of $x$ that give maximum and minimum values of the function on the indicated intervals.

$$f(x) = \frac{\sin x}{x}; \quad [\pi, 3\pi]$$

## Hint

Extreme values occur at endpoints or where $f'(x) = 0$; use Newton's Method to solve $x\cos x - \sin x = 0$.

## Solution

By the quotient rule,
$$f'(x) = \frac{x\cos x - \sin x}{x^2},$$
so critical points satisfy $x\cos x = \sin x$, that is $\tan x = x$. Applying Newton's Method to $g(x) = \tan x - x$ (or equivalently to $x\cos x - \sin x$) on $[\pi, 3\pi]$ gives
$$x \approx 4.49341 \quad\text{and}\quad x \approx 7.72525.$$
Evaluating, $f(\pi) = 0$, $f(3\pi) = 0$, and
$$f(4.49341) \approx -0.21723,\quad f(7.72525) \approx 0.12837.$$
So:
- maximum at $\boxed{x \approx 7.72525}$ (value $\approx 0.12837$),
- minimum at $\boxed{x \approx 4.49341}$ (value $\approx -0.21723$).
