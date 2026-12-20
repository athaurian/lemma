---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q047"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 35
question_label: "8.4 Exercise 35"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q047.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

If $f(x)$ tends to infinity at both $a$ and $b$, then we define

$$\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx,$$

where $c$ is any point between $a$ and $b$, provided of course that both the latter integrals converge. Otherwise, we say that the given integral diverges. Use this to evaluate $\int_{-3}^3 \frac{x}{\sqrt{9-x^2}}\,dx$ or show that it diverges.

## Hint

Take $c=0$ and evaluate each one-sided integral with the antiderivative $-\sqrt{9-x^2}$.

## Solution

The integrand is unbounded at both $x=-3$ and $x=3$. Split at $c=0$:

$$\int_{-3}^{3} \frac{x}{\sqrt{9-x^2}}\,dx = \int_{-3}^{0} \frac{x}{\sqrt{9-x^2}}\,dx + \int_{0}^{3} \frac{x}{\sqrt{9-x^2}}\,dx.$$

An antiderivative is $-\sqrt{9-x^2}$. On $[-3,0]$:

$$\int_{-3}^{0} \frac{x\,dx}{\sqrt{9-x^2}} = \left[-\sqrt{9-x^2}\right]_{-3}^{0} = -3 - 0 = -3.$$

On $[0,3]$:

$$\int_{0}^{3} \frac{x\,dx}{\sqrt{9-x^2}} = \left[-\sqrt{9-x^2}\right]_{0}^{3} = 0 - (-3) = 3.$$

Both pieces converge, so the integral converges to $-3 + 3 = 0$.