---
id: "calc1-notes-varberg-calculus-c0378-q123"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.2"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-2"
question_number: 65
question_label: "65"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0378-q123.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the region bounded by the curve $y = \ln x$, the $x$-axis, and the line $x = e$.

## Hint

The curve crosses the x-axis at $x = 1$, so the area is $\int_1^e \ln x\,dx$.

## Solution

The region is bounded below by the x-axis for $1 \le x \le e$. Using $\int\ln x\,dx = x\ln x - x$, the area is $\left[x\ln x - x\right]_1^e = (e - e) - (0 - 1) = \boxed{1}$.
