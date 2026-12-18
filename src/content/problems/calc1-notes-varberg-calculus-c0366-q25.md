---
id: "calc1-notes-varberg-calculus-c0366-q25"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 25
question_label: "6.6 Exercise 25"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q25.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)"
rubric_files: []
references:
  - kind: problem
    id: calc1-notes-varberg-calculus-c0366-q11
has_diagram: false
has_illegible: false
---

## Problem

Use Pappus's Theorem to find the volume of the solid obtained when the region bounded by $y = x^3$, $y = 0$, and $x = 1$ is revolved about the $y$-axis (see Problem 11 for the centroid). Do the same problem by the method of cylindrical shells to check your answer.

## Hint

Pappus: $V = 2\pi\bar{x}A$, where $(\bar{x},\bar{y})$ is the centroid of the region and $A$ its area.

## Solution

From Problem 11, the region under $y = x^3$ on $[0,1]$ has area $A = 1/4$ and centroid $\bar{x} = 4/5$ (the distance from the centroid to the $y$-axis). By Pappus's Theorem,
$$V = 2\pi\bar{x}A = 2\pi\cdot\frac{4}{5}\cdot\frac{1}{4} = \boxed{\frac{2\pi}{5}}.$$
Cylindrical shells give
$$V = \int_0^1 2\pi x\cdot x^3\,dx = 2\pi\int_0^1 x^4\,dx = 2\pi\cdot\frac{1}{5} = \frac{2\pi}{5},$$
in agreement.
