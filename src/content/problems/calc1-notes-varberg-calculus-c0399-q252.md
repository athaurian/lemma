---
id: "calc1-notes-varberg-calculus-c0399-q252"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 26
question_label: "26"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q252.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate the integral.

$$\int \cos^4\left(\frac{x}{2}\right)dx$$

## Hint

Use $\cos^2\theta = \frac{1+\cos 2\theta}{2}$ twice.

## Solution

Let $u = x/2$, so $dx = 2\,du$. With $\cos^2 u = \frac{1+\cos 2u}{2}$,

$$\cos^4 u = \left(\frac{1+\cos 2u}{2}\right)^2 = \frac{3}{8} + \frac{1}{2}\cos 2u + \frac{1}{8}\cos 4u.$$

Then

$$\int \cos^4\left(\frac{x}{2}\right)dx = 2\int \cos^4 u\,du = \frac{3u}{4} + \frac{1}{2}\sin 2u + \frac{1}{16}\sin 4u + C = \boxed{\frac{3x}{8} + \frac{1}{2}\sin x + \frac{1}{16}\sin 2x + C}.$$
