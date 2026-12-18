---
id: "calc1-notes-varberg-calculus-c0329-q131"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 38
question_label: "6.4 Exercise 38"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q131.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 354)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The circle $x = a\cos t$, $y = a\sin t$, $0 \le t \le 2\pi$, is revolved about the line $x = b$, $0 < a < b$, thus generating a torus (doughnut). Find its surface area.

## Hint

$A = 2\pi\int (b - x)\,ds$ with $ds = a\,dt$.

## Solution

The distance from the point $(x,y)$ to the axis $x = b$ is $b - x = b - a\cos t$, and $ds = a\,dt$. Thus
$$
A = 2\pi\int_0^{2\pi}(b - a\cos t)\,a\,dt
= 2\pi a\left[bt - a\sin t\right]_0^{2\pi} = \boxed{4\pi^2 ab}.
$$
Check by Pappus: the circumference $2\pi a$ travels $2\pi b$.
