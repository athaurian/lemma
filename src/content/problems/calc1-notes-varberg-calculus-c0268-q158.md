---
id: "calc1-notes-varberg-calculus-c0268-q158"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 53
question_label: "53"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q158.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 295 / book p. 290)"
---

## Problem

Find $f(x)$ if

$$\int_0^{x^2} f(t)\,dt = \frac13 x^3.$$

## Hint

Differentiate both sides using the chain rule on the upper limit, then substitute $u = x^2$.

## Solution

Differentiating, $f(x^2)\cdot 2x = x^2$, so $f(x^2) = \frac{x}{2}$. Writing $u = x^2$ gives $x = \sqrt{u}$, hence

$$f(u) = \frac{\sqrt{u}}{2}, \qquad f(x) = \boxed{\frac{\sqrt{x}}{2}}.$$

Check: $\int_0^{x^2}\frac{\sqrt{t}}{2}\,dt = \left[\frac{t^{3/2}}{3}\right]_0^{x^2} = \frac{x^3}{3}$.
