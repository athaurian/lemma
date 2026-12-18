---
id: "calc1-notes-varberg-calculus-c0366-q27"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 27
question_label: "6.6 Exercise 27"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q27.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Pappus's Theorem together with the known volume of a sphere to find the centroid of a semicircular region of radius $a$.

## Hint

Revolving the semicircular region about its diameter produces a sphere of volume $\frac{4}{3}\pi a^3$; the area is $\pi a^2/2$.

## Solution

Let the semicircular region be $y \ge 0$, $x^2 + y^2 \le a^2$. Revolving it about the $x$-axis (the diameter) generates a sphere of volume $V = \frac{4}{3}\pi a^3$, and its area is $A = \frac{\pi a^2}{2}$.

Pappus's Theorem gives $V = 2\pi\bar{y}A$, so
$$\bar{y} = \frac{V}{2\pi A} = \frac{\frac{4}{3}\pi a^3}{2\pi\cdot\frac{\pi a^2}{2}} = \frac{\frac{4}{3}\pi a^3}{\pi^2 a^2} = \frac{4a}{3\pi}.$$
By symmetry $\bar{x} = 0$, so the centroid is $\boxed{(0, 4a/(3\pi))}$.
