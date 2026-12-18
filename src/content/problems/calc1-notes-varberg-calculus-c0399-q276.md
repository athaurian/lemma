---
id: "calc1-notes-varberg-calculus-c0399-q276"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 50
question_label: "50"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q276.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the region bounded by the $x$-axis, the curve

$$y = \frac{18}{x^2\sqrt{x^2+9}},$$

and the lines $x = \sqrt3$ and $x = 3\sqrt3$.

## Hint

Substitute $x = 3\tan\theta$.

## Solution

$$A = \int_{\sqrt3}^{3\sqrt3} \frac{18\,dx}{x^2\sqrt{x^2+9}}.$$

With $x = 3\tan\theta$, $dx = 3\sec^2\theta\,d\theta$, $\sqrt{x^2+9} = 3\sec\theta$ and $x^2 = 9\tan^2\theta$:

$$A = \int_{\pi/6}^{\pi/3} \frac{18\cdot 3\sec^2\theta}{9\tan^2\theta\cdot 3\sec\theta}\,d\theta = \int_{\pi/6}^{\pi/3} \frac{2\cos\theta}{\sin^2\theta}\,d\theta = \left[-\frac{2}{\sin\theta}\right]_{\pi/6}^{\pi/3} = \boxed{4 - \frac{4}{\sqrt3}}.$$
