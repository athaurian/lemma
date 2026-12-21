---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 27
question_label: "7.5 Exercise 27"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be any $n \times n$ matrix with complex entries, and define the matrices $B$ and $C$ to be
$$B = \tfrac{1}{2}(A + A^{*}) \quad \text{and} \quad C = \tfrac{1}{2i}(A - A^{*}).$$
a. Show that $B$ and $C$ are Hermitian.

b. Show that $A = B + iC$ and $A^{*} = B - iC$.

c. What condition must $B$ and $C$ satisfy for $A$ to be normal?

## Hint

Use $(A+B)^{*} = A^{*} + B^{*}$ and $(kA)^{*} = \overline{k}A^{*}$, and in part (c) expand $AA^{*} = A^{*}A$ in terms of $B$ and $C$.

## Solution

**a.** Using the conjugate-transpose properties,
$$B^{*} = \tfrac{1}{2}(A^{*} + A) = B, \qquad C^{*} = \overline{\tfrac{1}{2i}}(A - A^{*}) = \tfrac{i}{2}(A^{*} - A) = \tfrac{1}{2i}(A - A^{*}) = C,$$
since $\overline{1/(2i)} = -1/(2i) \cdot (-1) = i/2$ and $-(A - A^{*}) = A^{*} - A$. So $B$ and $C$ are Hermitian.

**b.** Adding,
$$B + iC = \tfrac{1}{2}(A + A^{*}) + \tfrac{i}{2i}(A - A^{*}) = \tfrac{1}{2}(A + A^{*}) + \tfrac{1}{2}(A - A^{*}) = A,$$
and subtracting,
$$B - iC = \tfrac{1}{2}(A + A^{*}) - \tfrac{1}{2}(A - A^{*}) = A^{*}.$$

**c.** Since $A = B + iC$ and $A^{*} = B - iC$,
$$AA^{*} = (B + iC)(B - iC) = B^{2} + C^{2} + i(CB - BC),$$
$$A^{*}A = (B - iC)(B + iC) = B^{2} + C^{2} - i(CB - BC).$$
These are equal exactly when $i(CB - BC) = -i(CB - BC)$, that is, when $CB - BC = 0$. So $A$ is normal if and only if $BC = CB$, meaning $B$ and $C$ commute.
