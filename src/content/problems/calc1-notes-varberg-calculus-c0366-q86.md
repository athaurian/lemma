---
id: "calc1-notes-varberg-calculus-c0366-q86"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Concepts Test"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 7
question_label: "6.8 Concepts Test 7"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "false"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

To calculate the volume of the solid obtained by revolving the region bounded by $y = -x^2+x$ and $y = 0$ about the $y$-axis, one should use the method of washers in preference to the method of shells.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

The region is $0 \le x \le 1$; horizontal slices (washers) would need the inverse function with two branches, while shells use $x$ directly.

## Solution

**False.** The region lies between $y = 0$ and $y = -x^2+x$ for $0 \le x \le 1$. To use washers about the $y$-axis one must slice horizontally, which requires solving $x^2 - x + y = 0$ for $x$, giving two branches $x = \frac{1\pm\sqrt{1-4y}}{2}$ and hence an outer and inner radius. Shells need only
$$V = 2\pi\int_0^1 x(-x^2+x)\,dx,$$
so shells are preferable.
