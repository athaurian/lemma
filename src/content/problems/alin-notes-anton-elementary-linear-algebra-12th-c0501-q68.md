---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
references:
  - kind: problem
    label: "Exercise 33"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q67"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Proofs.

Use the hint in Exercise 33 to prove parts (b) and (c) of Theorem 8.6.1.

## Hint

Use the formulas for $A'$ and $B'$ from Exercise 33 and look at the constant term and at which quantities determine the image line.

## Solution

Using the notation of Exercise 33, the image of $Ax + By + C = 0$ under multiplication by the invertible matrix $M$ is

$$A'x' + B'y' + C = 0, \quad A' = \frac{dA - cB}{ad - bc}, \quad B' = \frac{-bA + aB}{ad - bc}.$$

(b) If the original line passes through the origin, then $C = 0$. The image equation becomes $A'x' + B'y' = 0$, which is again a line through the origin.

(c) Two parallel lines can be written as $Ax + By + C_1 = 0$ and $Ax + By + C_2 = 0$ with the same $A$ and $B$. Their images are $A'x' + B'y' + C_1 = 0$ and $A'x' + B'y' + C_2 = 0$ with the same $A'$ and $B'$ (those coefficients depend only on $A$, $B$, and $M$). Two lines with proportional normal vectors $(A', B')$ are parallel, so the images are parallel.
