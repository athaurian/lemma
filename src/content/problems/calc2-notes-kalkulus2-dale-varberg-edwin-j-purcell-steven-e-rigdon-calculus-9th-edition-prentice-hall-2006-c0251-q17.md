---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q17"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 53
question_label: "4.3 Exercise 53"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $f(x)$ if $\int_0^{x^2} f(t)\,dt = \frac13 x^3$.

## Hint

Differentiate both sides with the chain rule: $\frac{d}{dx}\int_0^{x^2} f(t)\,dt = f(x^2)\cdot 2x$.

## Solution

Differentiate both sides with respect to $x$, using the First Fundamental Theorem and the chain rule:
$$f(x^2)\cdot 2x = x^2, \qquad \text{so} \qquad f(x^2) = \frac{x}{2} \quad (x \neq 0).$$
Writing $u = x^2$ (so $x = \sqrt u$ for $x > 0$),
$$f(u) = \frac{\sqrt u}{2}, \qquad \text{that is} \qquad f(x) = \boxed{\frac{\sqrt x}{2}}.$$
Check for $x \ge 0$: $\int_0^{x^2} \frac{\sqrt t}{2}\,dt = \left[\frac{t^{3/2}}{3}\right]_0^{x^2} = \frac{x^3}{3}$. ✓
