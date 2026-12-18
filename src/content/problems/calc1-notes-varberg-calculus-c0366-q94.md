---
id: "calc1-notes-varberg-calculus-c0366-q94"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Concepts Test"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 15
question_label: "6.8 Concepts Test 15"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 1
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q94.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

According to Pappus's Theorem, the volume of the solid obtained by revolving the region (of area 2) bounded by $y = \sin x$, $y = 0$, $x = 0$, and $x = \pi$ about the $y$-axis is
$$2(2\pi)\left(\frac{\pi}{2}\right) = 2\pi^2.$$

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

The centroid of the region is at $\bar{x} = \pi/2$ by symmetry, and $A = 2$.

## Solution

**True.** The area is $A = \int_0^\pi \sin x\,dx = 2$, and by symmetry about $x = \pi/2$ the centroid has $\bar{x} = \pi/2$. Pappus gives
$$V = 2\pi\bar{x}A = 2\pi\cdot\frac{\pi}{2}\cdot 2 = \boxed{2\pi^2},$$
which is exactly the stated $2(2\pi)(\pi/2)$.
