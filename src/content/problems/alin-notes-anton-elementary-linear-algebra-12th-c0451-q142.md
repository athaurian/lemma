---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 142
question_label: "8.2 Exercise 38"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q142.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) Let
$$D(f) = f'(x) \quad \text{and} \quad J(f) = \int_{0}^{x} f(t)\,dt$$
be the linear transformations in Examples 11 and 12 of Section 8.1. Find $(J \circ D)(f)$ for

a. $f(x) = x^{2}+3x+2$

b. $f(x) = \sin x$

## Hint

$(J \circ D)(f)(x) = \int_0^x f'(t)\,dt = f(x) - f(0)$.

## Solution

Using the Fundamental Theorem, $(J \circ D)(f)(x) = f(x) - f(0)$.

**a.** With $f(0) = 2$: $(J \circ D)(f) = x^{2}+3x+2-2 = x^{2}+3x$.

**b.** With $f(0) = 0$: $(J \circ D)(f) = \sin x$.
