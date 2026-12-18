---
id: "calc1-notes-varberg-calculus-c0378-q121"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.2"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-2"
question_number: 63
question_label: "63"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0378-q121.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)"
rubric_files: []
has_diagram: false
---

## Problem

Use Problems 56 and 57 to derive $\int x^4\cos 3x\,dx = \frac{1}{3}x^4\sin 3x + \frac{4}{9}x^3\cos 3x - \frac{4}{9}x^2\sin 3x - \frac{8}{27}x\cos 3x + \frac{8}{81}\sin 3x + C$

## Hint

Alternate the two reduction formulas, starting with Problem 57.

## Solution

Applying $\int x^{\alpha}\cos 3x\,dx = \frac{x^{\alpha}\sin 3x}{3} - \frac{\alpha}{3}\int x^{\alpha-1}\sin 3x\,dx$ and then the formula of Problem 56 alternately for $\alpha = 4,3,2,1$, and finishing with $\int\cos 3x\,dx = \frac{\sin 3x}{3}$, yields the stated expression.
