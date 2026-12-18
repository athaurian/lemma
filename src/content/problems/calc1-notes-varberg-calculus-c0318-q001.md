---
id: "calc1-notes-varberg-calculus-c0318-q001"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.6 - Concepts Review"
paper_slug: "varberg-calculus-5-6-concepts"
question_number: 1
question_label: "1"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

The pattern of coefficients in the Trapezoidal Rule is _____.

## Hint

Write the Trapezoidal Rule for a small $n$ and read off the weights of the interior points.

## Solution

For $n$ subintervals the Trapezoidal Rule weights the two endpoints by 1 and every interior point by 2, all multiplied by $h/2$:

$$T_n = \frac{h}{2}\left[f(x_0) + 2f(x_1) + \cdots + 2f(x_{n-1}) + f(x_n)\right].$$

So the pattern is $\boxed{1, 2, 2, \ldots, 2, 1}$.
