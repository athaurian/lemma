---
id: "calc1-notes-varberg-calculus-c0399-q028"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.4"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-4"
question_number: 28
question_label: "28"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q028.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Problem 27
    id: calc1-notes-varberg-calculus-c0399-q027

---

## Problem

The region of Problem 27 is revolved about the $y$-axis. Find the volume of the resulting solid.

## Hint

Use cylindrical shells: $V = 2\pi\int_0^1 \frac{x\,dx}{x^2+2x+5}$.

## Solution

$V = 2\pi\int_0^1\frac{x\,dx}{(x+1)^2+4}$. With $u = x+1$, $2\pi\int_1^2\frac{u-1}{u^2+4}\,du = 2\pi\left[\frac{1}{2}\ln(u^2+4)-\frac{1}{2}\arctan\frac{u}{2}\right]_1^2 = \boxed{\pi\left[\ln\frac{8}{5}-\frac{\pi}{4}+\arctan\frac{1}{2}\right]}$.
