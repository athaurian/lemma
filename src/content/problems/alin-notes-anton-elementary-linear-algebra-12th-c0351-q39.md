---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 39
question_label: "Chapter 5 Supplementary Exercise 16"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q39.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 5"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q28"
    excerpt: "The coefficient of $\\lambda^{n-1}$ in the characteristic polynomial is $-\\operatorname{tr}(A)$."
has_diagram: false
has_illegible: false
---

## Problem

Suppose that a $4 \times 4$ matrix $A$ has eigenvalues $\lambda_1 = 1$, $\lambda_2 = -2$, $\lambda_3 = 3$, and $\lambda_4 = -3$.

a. Use the method of Exercise 24 of Section 5.1 to find $\det(A)$.

b. Use Exercise 5 above to find $\operatorname{tr}(A)$.

## Hint

The determinant is the product of the eigenvalues and the trace is their sum.

## Solution

a. The determinant of a matrix equals the product of its eigenvalues (counted with multiplicity), so

$$\det(A) = (1)(-2)(3)(-3) = 18.$$

b. The trace is the sum of the eigenvalues:

$$\operatorname{tr}(A) = 1 - 2 + 3 - 3 = -1,$$

consistent with the coefficient $-\operatorname{tr}(A) = 1$ of $\lambda^3$ in the characteristic polynomial.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q39.py` checks both conclusions against the characteristic polynomial of a diagonal matrix with the given eigenvalues.
