---
id: "calc1-notes-varberg-calculus-c0399-q030"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.4"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-4"
question_number: 30
question_label: "30"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q030.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

Find $\int_0^3 \frac{x^3\,dx}{\sqrt{9+x^2}}$ by making the substitutions $u=\sqrt{9+x^2}$, $u^2=9+x^2$, $2u\,du=2x\,dx$.

## Hint

With $u = \sqrt{9+x^2}$ we have $x^2 = u^2-9$ and $x\,dx = u\,du$.

## Solution

Write $x^3\,dx = x^2\cdot x\,dx = (u^2-9)u\,du$. Then $\int (u^2-9)\,du = \frac{u^3}{3}-9u$. As $x$ runs from $0$ to $3$, $u$ runs from $3$ to $\sqrt{18} = 3\sqrt{2}$, so the value is $\left(\frac{(3\sqrt2)^3}{3}-27\sqrt2\right)-\left(9-27\right) = (18\sqrt2-27\sqrt2)+18 = \boxed{18-9\sqrt2}$.
