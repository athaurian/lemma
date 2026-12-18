---
id: "calc1-notes-varberg-calculus-c0366-q110"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 8
question_label: "6.8 Sample Test 8"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q110.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 371)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The natural length of a certain spring is 16 inches, and a force of 8 pounds is required to keep it stretched 8 inches. Find the work done in each case.

(a) Stretching it from a length of 18 inches to a length of 24 inches.

(b) Compressing it from its natural length to a length of 12 inches.

## Hint

Hooke's Law $F = kx$ with $k = 8/8 = 1$ lb/in; work is $\int kx\,dx$ over the displacements.

## Solution

Since 8 lb stretches the spring 8 in, $k = 1$ lb/in and $F = x$.

(a) The extension goes from $18-16 = 2$ in to $24-16 = 8$ in:
$$W = \int_2^8 x\,dx = \left[\frac{x^2}{2}\right]_2^8 = 32-2 = 30 \text{ in}\cdot\text{lb} = \boxed{\frac{5}{2}} \text{ ft}\cdot\text{lb}.$$

(b) Compressing by $x$ also requires force $kx$, so from 16 in to 12 in (compression $0$ to $4$ in):
$$W = \int_0^4 x\,dx = 8 \text{ in}\cdot\text{lb} = \boxed{\frac{2}{3}} \text{ ft}\cdot\text{lb}.$$
