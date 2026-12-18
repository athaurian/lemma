---
id: "calc1-notes-varberg-calculus-c0329-q90"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.3 - Volumes of Solids of Revolution: Shells"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 22
question_label: "6.3 Exercise 22"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q90.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 346)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The region bounded by $y = 2 + \sin x$, $y = 0$, $x = 0$, and $x = 2\pi$ is revolved about the $y$-axis. Find the volume that results. Hint: $\int x\sin x\,dx = \sin x - x\cos x + C$.

## Hint

Shells: $V = 2\pi\int_0^{2\pi}x(2 + \sin x)\,dx$.

## Solution

Shells of radius $x$ and height $2 + \sin x$:
$$V = 2\pi\int_0^{2\pi}\left(2x + x\sin x\right)dx.$$
With $\int_0^{2\pi}x\,dx = 2\pi^2$ and the hint,
$$\int_0^{2\pi}x\sin x\,dx = \left[\sin x - x\cos x\right]_0^{2\pi} = -2\pi,$$
so
$$V = 2\pi\left(4\pi^2 - 2\pi\right) = \boxed{8\pi^3 - 4\pi^2 \approx 208.6}.$$
