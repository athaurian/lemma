---
id: "calc1-notes-varberg-calculus-c0366-q113"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 11
question_label: "6.8 Sample Test 11"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q113.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 371)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A region $R$ is bounded by the line $y = 4x$ and the parabola $y = x^2$. Find the area of $R$ by

(a) taking $x$ as the integration variable, and

(b) taking $y$ as the integration variable.

## Hint

The curves meet at $x = 0$ and $x = 4$; on that interval $4x \ge x^2$. For $y$-integration, $x$ ranges over $\sqrt{y}$ to $y/4$ for $0 \le y \le 16$.

## Solution

(a) The curves meet where $4x = x^2$, i.e. $x = 0$ and $x = 4$, with $4x \ge x^2$ between:
$$A = \int_0^4 (4x-x^2)\,dx = \left[2x^2-\frac{x^3}{3}\right]_0^4 = 32-\frac{64}{3} = \boxed{\frac{32}{3}}.$$

(b) Solving for $x$: $x = y/4$ (line) and $x = \sqrt{y}$ (parabola), with $y$ from $0$ to $16$ and $\sqrt{y} \ge y/4$:
$$A = \int_0^{16}\left(\sqrt{y}-\frac{y}{4}\right)dy = \left[\frac{2}{3}y^{3/2}-\frac{y^2}{8}\right]_0^{16} = \frac{128}{3}-32 = \boxed{\frac{32}{3}}.$$
