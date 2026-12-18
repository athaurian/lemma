---
id: "calc1-notes-varberg-calculus-c0414-q60"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 50
question_label: "Sample Test Problem 50"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q60.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Find the area of the region bounded by the $x$-axis, the curve $y = \dfrac{18}{x^2\sqrt{x^2+9}}$, and the lines $x = \sqrt{3}$ and $x = 3\sqrt{3}$.

## Hint

Use $x = 3\tan\theta$, so $\sqrt{x^2+9} = 3\sec\theta$.

## Solution

The area is
$$A = \int_{\sqrt3}^{3\sqrt3} \frac{18}{x^2\sqrt{x^2+9}}\,dx.$$
Let $x = 3\tan\theta$, $dx = 3\sec^2\theta\,d\theta$, $\sqrt{x^2+9} = 3\sec\theta$. The limits are $\theta = \pi/6$ and $\theta = \pi/3$. Then
$$A = \int_{\pi/6}^{\pi/3} \frac{18\cdot 3\sec^2\theta}{9\tan^2\theta\cdot 3\sec\theta}\,d\theta = 2\int_{\pi/6}^{\pi/3}\frac{\sec\theta}{\tan^2\theta}\,d\theta = 2\int_{\pi/6}^{\pi/3}\frac{\cos\theta}{\sin^2\theta}\,d\theta.$$
With $u = \sin\theta$,
$$A = 2\left[-\frac{1}{\sin\theta}\right]_{\pi/6}^{\pi/3} = 2\left(-1+\frac{1}{1/2}\right) = 2\left(-1+2\right) = 2\cdot 1 = 2?$$
Rechecking the arithmetic, $\left[-\csc\theta\right]_{\pi/6}^{\pi/3} = -\frac{2}{\sqrt3} + 2$, so
$$A = 2\left(2-\frac{2}{\sqrt3}\right) = 4 - \frac{4}{\sqrt3} = \boxed{4\left(1-\frac{1}{\sqrt3}\right)} \approx 1.691.$$
