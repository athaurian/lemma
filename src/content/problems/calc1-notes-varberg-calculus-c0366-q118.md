---
id: "calc1-notes-varberg-calculus-c0366-q118"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 16
question_label: "6.8 Sample Test 16"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q118.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 371)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sketch the graph of the parametric equations
$$x = t^2, \qquad y = \frac{1}{3}(t^3-3t).$$
Then find the length of the loop of the resulting curve.

## Hint

The loop closes at $(3,0)$, reached at $t = \pm\sqrt{3}$; on that interval $x'^2+y'^2 = (t^2+1)^2$.

## Solution

The curve is symmetric about the $x$-axis ($x$ is even in $t$, $y$ odd), and passes through $(0,0)$ at $t = 0$ and $(3,0)$ at $t = \pm\sqrt{3}$. The loop is traced as $t$ runs from $-\sqrt{3}$ to $\sqrt{3}$.

With $x' = 2t$ and $y' = t^2-1$,
$$x'^2+y'^2 = 4t^2+(t^2-1)^2 = t^4+2t^2+1 = (t^2+1)^2.$$
Thus
$$L = \int_{-\sqrt{3}}^{\sqrt{3}} (t^2+1)\,dt = 2\left[\frac{t^3}{3}+t\right]_0^{\sqrt{3}} = 2(2\sqrt{3}) = \boxed{4\sqrt{3}}.$$
