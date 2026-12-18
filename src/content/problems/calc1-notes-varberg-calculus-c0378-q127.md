---
id: "calc1-notes-varberg-calculus-c0378-q127"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.2"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-2"
question_number: 69
question_label: "69"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0378-q127.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the region bounded by the graphs of $y = x\sin x$ and $y = x\cos x$ from $x = 0$ to $x = \pi/4$.

## Hint

On $[0,\pi/4]$, $\cos x \ge \sin x$, so integrate $x(\cos x-\sin x)$.

## Solution

$\int_0^{\pi/4} x(\cos x-\sin x)dx = \left[x\sin x + x\cos x - \sin x + \cos x\right]_0^{\pi/4} = \boxed{\frac{\pi\sqrt{2}}{4} - 1}$.
