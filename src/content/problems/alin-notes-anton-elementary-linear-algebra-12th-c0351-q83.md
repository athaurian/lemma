---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 83
question_label: "6.1 Exercise 40"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q83.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 364 / book p. 350)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Calculus required) In Exercises 39–40, use the inner product

$$\langle f, g\rangle = \int_{0}^{1} f(x)g(x)\,dx$$

on $C[0,1]$ to compute $\langle f, g\rangle$.

$$f = x, \quad g = e^x$$

## Hint

Integrate $\int x e^x\,dx$ by parts.

## Solution

$$\langle f,g\rangle = \int_0^1 x e^x\,dx.$$

Integrating by parts with $u = x$, $dv = e^x\,dx$:

$$\int_0^1 xe^x\,dx = \left[xe^x\right]_0^1 - \int_0^1 e^x\,dx = e - (e-1) = 1.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q83.py` recomputes the integral with SymPy.
