---
id: "calc1-notes-varberg-calculus-c0399-q259"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 33
question_label: "33"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q259.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the integral.

$$\int e^{\ln(3\cos x)}\,dx$$

## Hint

Simplify the integrand first, using $e^{\ln u} = u$ for $u>0$.

## Solution

On any interval where $\cos x>0$ we have $3\cos x>0$, hence $e^{\ln(3\cos x)} = 3\cos x$. Therefore

$$\int e^{\ln(3\cos x)}\,dx = \int 3\cos x\,dx = \boxed{3\sin x+C}.$$
