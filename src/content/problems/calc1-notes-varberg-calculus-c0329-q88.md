---
id: "calc1-notes-varberg-calculus-c0329-q88"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.3 - Volumes of Solids of Revolution: Shells"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 20
question_label: "6.3 Exercise 20"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q88.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 346)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Set up the integral (using shells) for the volume of the torus obtained by revolving the region inside the circle $x^2 + y^2 = a^2$ about the line $x = b$, where $b > a$. Then evaluate this integral. Hint: As you simplify, it may help to think of part of this integral as an area.

## Hint

Shells: $V = 2\pi\int_{-a}^{a}(b - x)\cdot 2\sqrt{a^2 - x^2}\,dx$; the $x\sqrt{a^2-x^2}$ part vanishes by oddness and the rest is a semicircle area.

## Solution

A vertical slice at $x$ has height $2\sqrt{a^2 - x^2}$ and shell radius $b - x$:
$$
V = 2\pi\int_{-a}^{a}(b - x)\cdot 2\sqrt{a^2 - x^2}\,dx
= 4\pi b\int_{-a}^{a}\sqrt{a^2 - x^2}\,dx - 4\pi\int_{-a}^{a}x\sqrt{a^2 - x^2}\,dx.
$$
The second integral vanishes (odd integrand), and the first is the area of a semicircle of radius $a$:
$$
V = 4\pi b\cdot\frac{\pi a^2}{2} = \boxed{2\pi^2 a^2 b}.
$$
Check by Pappus: the area $\pi a^2$ travels $2\pi b$, giving $2\pi^2a^2b$.
