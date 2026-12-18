---
id: "calc1-notes-varberg-calculus-c0378-q055"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.1"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-1"
question_number: 55
question_label: "55"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0378-q055.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)"
rubric_files: []
has_diagram: false
---

## Problem

Find the length of the curve $y = \ln(\cos x)$ between $x = 0$ and $x = \pi/4$.

## Hint

Use the arc length formula $L = \int\sqrt{1+(y')^2}\,dx$.

## Solution

Here $y' = -\tan x$, so $L = \int_0^{\pi/4}\sqrt{1+\tan^2 x}\,dx = \int_0^{\pi/4}\sec x\,dx = \left[\ln|\sec x+\tan x|\right]_0^{\pi/4} = \boxed{\ln(\sqrt{2}+1)}$.
