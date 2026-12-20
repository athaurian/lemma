---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q17"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 17
question_label: "3.7 Exercise 17"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-20, approximate the values of $x$ that give maximum and minimum values of the function on the indicated intervals.

$$f(x) = x^4 + x^3 + x^2 + x; \quad [-1, 1]$$

## Hint

Extreme values occur at endpoints or where $f'(x) = 0$; use Newton's Method to solve $f'(x) = 0$.

## Solution

Here $f'(x) = 4x^3 + 3x^2 + 2x + 1$. Applying Newton's Method to $f'$ with $f''(x) = 12x^2 + 6x + 2$ and starting at $x_1 = -0.5$:
$$x_2 = -0.625,\quad x_3 = -0.606\ldots,\quad x_4 \approx -0.605830,$$
so the only critical point in $[-1,1]$ is $x \approx -0.60583$, with $f(-0.60583) \approx -0.32645$.

Comparing with the endpoints, $f(-1) = 0$ and $f(1) = 4$:
- maximum at $\boxed{x = 1}$ (value $4$),
- minimum at $\boxed{x \approx -0.60583}$ (value $\approx -0.32645$).
