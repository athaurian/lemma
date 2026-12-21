---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q82"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 82
question_label: "6.1 Exercise 39"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q82.py"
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

$$f = \cos 2\pi x, \quad g = \sin 2\pi x$$

## Hint

Use the identity $\sin 4\pi x = 2\sin 2\pi x\cos 2\pi x$.

## Solution

$$\langle f,g\rangle = \int_0^1 \cos(2\pi x)\sin(2\pi x)\,dx = \frac{1}{2}\int_0^1 \sin(4\pi x)\,dx = \frac{1}{2}\left[-\frac{\cos 4\pi x}{4\pi}\right]_0^1 = 0,$$

since $\cos 4\pi = \cos 0 = 1$. Over a full period the positive and negative parts of the sine cancel.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q82.py` recomputes the integral with SymPy.
