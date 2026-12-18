---
id: "calc1-notes-varberg-calculus-c0366-q01"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 1
question_label: "6.6 Exercise 1"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q01.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 361)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Particles of mass $m_1 = 5$, $m_2 = 7$, and $m_3 = 9$ are located at $x_1 = 2$, $x_2 = -2$, and $x_3 = 1$ along a line. Where is the center of mass?

## Hint

For masses on a line the center of mass is the mass-weighted average $\bar{x} = \sum m_i x_i / \sum m_i$.

## Solution

The total mass is $m = 5 + 7 + 9 = 21$, and the moment about the origin is
$$M = 5\cdot 2 + 7\cdot(-2) + 9\cdot 1 = 10 - 14 + 9 = 5.$$
Hence
$$\bar{x} = \frac{M}{m} = \boxed{\frac{5}{21}}.$$
The center of mass lies at $x = 5/21 \approx 0.238$, a little to the right of the origin, pulled there by the 9-unit mass at $x = 1$.
