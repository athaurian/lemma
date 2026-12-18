---
id: "calc1-notes-varberg-calculus-c0399-q229"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 3
question_label: "3"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q229.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int_0^{\pi/2} e^{\cos x}\sin x\,dx$$

## Hint

Substitute $u = \cos x$, so that $\sin x\,dx = -du$.

## Solution

Let $u = \cos x$. Then $du = -\sin x\,dx$, and the limits become $u = 1$ at $x = 0$ and $u = 0$ at $x = \pi/2$. So

$$\int_0^{\pi/2} e^{\cos x}\sin x\,dx = \int_1^0 e^u(-du) = \int_0^1 e^u\,du = \left[e^u\right]_0^1 = \boxed{e - 1}.$$
