---
id: "calc1-notes-varberg-calculus-c0378-q057"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.1"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-1"
question_number: 57
question_label: "57"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0378-q057.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\int_0^{2\pi} \frac{x|\sin x|}{1+\cos^2 x}\,dx$. (Hint: make the substitution $u = x-\pi$ in the definite integral and then use symmetry properties.)

## Hint

Shift by $x = u+\pi$ and split the integral into an odd part and a constant part.

## Solution

With $x = u+\pi$, $\int_0^{2\pi}\frac{x|\sin x|}{1+\cos^2 x}\,dx = \int_{-\pi}^{\pi}\frac{(u+\pi)|\sin u|}{1+\cos^2 u}\,du$. The term $\frac{u|\sin u|}{1+\cos^2 u}$ is odd, so its integral vanishes. Thus the value is $\pi\int_{-\pi}^{\pi}\frac{|\sin u|}{1+\cos^2 u}\,du = 2\pi\int_0^{\pi}\frac{\sin u}{1+\cos^2 u}\,du = 2\pi\cdot\frac{\pi}{2} = \boxed{\pi^2}$.
