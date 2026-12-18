---
id: "calc1-notes-varberg-calculus-c0399-q258"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 32
question_label: "32"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q258.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the integral.

$$\int \cos^5 x\sqrt{\sin x}\,dx$$

## Hint

Write $\cos^5 x = (1-\sin^2 x)^2\cos x$ and substitute $u = \sin x$.

## Solution

Let $u = \sin x$, so $du = \cos x\,dx$. Since

$$\cos^5 x = (\cos^2 x)^2\cos x = (1-\sin^2 x)^2\cos x = (1-u^2)^2\cos x,$$

we get

$$\int \cos^5 x\sqrt{\sin x}\,dx = \int (1-u^2)^2u^{1/2}\,du = \int \left(u^{1/2}-2u^{5/2}+u^{9/2}\right)du.$$

Thus

$$\int \cos^5 x\sqrt{\sin x}\,dx = \frac{2}{3}u^{3/2}-\frac{4}{7}u^{7/2}+\frac{2}{11}u^{11/2}+C,$$

that is,

$$\int \cos^5 x\sqrt{\sin x}\,dx = \boxed{\frac{2}{3}\sin^{3/2} x-\frac{4}{7}\sin^{7/2} x+\frac{2}{11}\sin^{11/2} x+C}.$$
