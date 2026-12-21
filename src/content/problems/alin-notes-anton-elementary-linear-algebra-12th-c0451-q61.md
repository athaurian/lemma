---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 61
question_label: "Supplementary Exercise 12"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that:

a. The matrix $iA$ is skew-Hermitian if and only if $A$ is Hermitian.

b. If $A$ is skew-Hermitian, then $A$ is unitarily diagonalizable and has pure imaginary eigenvalues.

## Hint

For (a) use $(iA)^{*} = -iA^{*}$. For (b) apply the spectral theorem to the Hermitian matrix $iA$.

## Solution

**a.** Since $\overline{i} = -i$,
$$(iA)^{*} = -iA^{*}.$$
Now $iA$ is skew-Hermitian exactly when $(iA)^{*} = -iA$, that is, $-iA^{*} = -iA$, which is equivalent to $A^{*} = A$, that is, to $A$ being Hermitian.

**b.** If $A$ is skew-Hermitian, then by part (a) the matrix $H = iA$ is Hermitian. By the spectral theorem $H$ is unitarily diagonalizable, $H = UDU^{*}$ with $D$ real diagonal and $U$ unitary. Then
$$A = -iH = U(-iD)U^{*},$$
where $-iD$ is diagonal with pure imaginary entries. So $A$ is unitarily diagonalizable, and its eigenvalues are the pure imaginary numbers $-i\mu$ with $\mu$ real.
