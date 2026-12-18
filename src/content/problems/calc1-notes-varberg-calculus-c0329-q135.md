---
id: "calc1-notes-varberg-calculus-c0329-q135"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 3
question_label: "6.5 Exercise 3"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q135.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A force of $0.6$ newton is required to keep a spring with a natural length of $0.08$ meter compressed to a length of $0.07$ meter. Find the work done in compressing the spring from its natural length to a length of $0.06$ meter. (Hooke's Law applies to compressing as well as stretching.)

## Hint

Compression $x = 0.01$ m requires $0.6$ N, so $k = 60$ N/m; integrate from $0$ to $0.02$.

## Solution

The compression is $x = 0.08 - 0.07 = 0.01$ m and $F = 0.6$ N, so $k = 0.6/0.01 = 60$ N/m. Compressing to $0.06$ m means $x$ goes from $0$ to $0.02$ m:
$$W = \int_0^{0.02} 60x\,dx = \left[30x^2\right]_0^{0.02} = 30\cdot 0.0004 = \boxed{0.012} \text{ J}.$$
