---
id: "calc1-notes-varberg-calculus-c0414-q44"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 34
question_label: "Sample Test Problem 34"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q44.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

$$\int \frac{dy}{y\sqrt{9-y^2}}$$

## Hint

Substitute $y = 3\sin\theta$, so $dy = 3\cos\theta\,d\theta$ and $\sqrt{9-y^2} = 3\cos\theta$.

## Solution

Let $y = 3\sin\theta$ with $-\frac{\pi}{2} < \theta < \frac{\pi}{2}$. Then $dy = 3\cos\theta\,d\theta$ and $\sqrt{9-y^2} = 3\cos\theta$, so
$$\int \frac{dy}{y\sqrt{9-y^2}} = \int \frac{3\cos\theta\,d\theta}{3\sin\theta\cdot 3\cos\theta} = \frac{1}{3}\int \csc\theta\,d\theta = \frac{1}{3}\ln|\csc\theta-\cot\theta| + C.$$
With $\sin\theta = y/3$ and $\cot\theta = \sqrt{9-y^2}/y$,
$$= \frac{1}{3}\ln\left|\frac{3-\sqrt{9-y^2}}{y}\right| + C = \boxed{\frac{1}{3}\ln\left|\frac{y}{3+\sqrt{9-y^2}}\right| + C},$$
where the last form uses $\frac{3-\sqrt{9-y^2}}{y} = \frac{y}{3+\sqrt{9-y^2}}$.
