---
id: "calc1-notes-varberg-calculus-c0399-q268"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 42
question_label: "42"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q268.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \frac{dx}{(16+x^2)^{3/2}}$$

## Hint

Use the trigonometric substitution $x = 4\tan\theta$.

## Solution

Let $x = 4\tan\theta$, so $dx = 4\sec^2\theta\,d\theta$ and $(16+x^2)^{3/2} = (16\sec^2\theta)^{3/2} = 64\sec^3\theta$. Then

$$\int \frac{dx}{(16+x^2)^{3/2}} = \int \frac{4\sec^2\theta}{64\sec^3\theta}\,d\theta = \frac{1}{16}\int \cos\theta\,d\theta = \frac{1}{16}\sin\theta + C.$$

Since $\sin\theta = \dfrac{x}{\sqrt{16+x^2}}$,

$$\int \frac{dx}{(16+x^2)^{3/2}} = \boxed{\frac{x}{16\sqrt{16+x^2}} + C}.$$
