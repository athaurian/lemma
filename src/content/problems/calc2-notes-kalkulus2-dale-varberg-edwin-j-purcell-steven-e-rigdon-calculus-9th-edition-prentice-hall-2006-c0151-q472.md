---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q472
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 50
question_label: '50'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q472.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 199 / book p. 190)
has_diagram: false
---

## Problem

Give an example of a function $f$ that is continuous on $[0,1]$, differentiable on $(0,1)$, and not differentiable on $[0,1]$, and has a tangent line at every point of $[0,1]$.

## Hint

You need a function that fails to be differentiable at an endpoint but still possesses a tangent line there. Think of a vertical tangent: $f(x) = \sqrt{x}$ at $x = 0$.

## Solution

Take
$$f(x) = \sqrt{x}.$$
- Continuous on $[0,1]$: yes, the square root is continuous on $[0,\infty)$.
- Differentiable on $(0,1)$: $f'(x) = \frac{1}{2\sqrt{x}}$ for $x > 0$.
- Not differentiable on $[0,1]$: at $x = 0$ the difference quotient $\frac{\sqrt{x}}{x} = \frac{1}{\sqrt{x}} \to \infty$, so $f'(0)$ does not exist.
- Tangent line at every point of $[0,1]$: at each $x \in (0,1)$ the tangent is $y = \sqrt{x} + \frac{1}{2\sqrt{x}}(X - x)$; at $x = 0$ the curve has the vertical tangent line $X = 0$ (the $y$-axis), since the slope tends to infinity.

$$\boxed{f(x) = \sqrt{x} \text{ on } [0,1]}$$
