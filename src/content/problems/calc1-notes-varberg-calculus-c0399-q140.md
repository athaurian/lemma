---
id: "calc1-notes-varberg-calculus-c0399-q140"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.6"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-6"
question_number: 55
question_label: "55"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

Find the following derivatives. (a) $\frac{d}{dx}\operatorname{erf}(x)$ (b) $\frac{d}{dx}\operatorname{Si}(x)$

## Hint

Both functions are accumulation functions of the form $\int_0^x g(t)dt$: differentiate with the Second Fundamental Theorem.

## Solution

(a) $\operatorname{erf}(x) = \frac{2}{\sqrt\pi}\int_0^x e^{-t^2}dt$, so $\frac{d}{dx}\operatorname{erf}(x) = \boxed{\frac{2}{\sqrt\pi}e^{-x^2}}$. (b) $\operatorname{Si}(x) = \int_0^x\frac{\sin t}{t}dt$, so $\frac{d}{dx}\operatorname{Si}(x) = \boxed{\frac{\sin x}{x}}$.
