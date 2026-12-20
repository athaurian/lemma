---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.10 (Leontief Input-Output Models)"
paper_slug: "alin-anton-11e-es110"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 115)"
rubric_files: []
has_diagram: false
---
## Problem

Prove: If $C$ is an $n \times n$ matrix whose entries are nonnegative and whose row sums are less than 1, then $I - C$ is invertible and has nonnegative entries. [Hint: $(A^T)^{-1} = (A^{-1})^T$ for any invertible matrix $A$.]

## Hint

Apply Theorem 1.10.1 to $C^T$, whose column sums are the row sums of $C$, and transpose the inverse.

## Solution

Let $C$ be nonnegative with all row sums less than 1. The column sums of $C^T$ equal the row sums of $C$, so every column sum of $C^T$ is less than 1, and $C^T$ is nonnegative. By Theorem 1.10.1 applied to the consumption matrix $C^T$, the matrix $I - C^T$ is invertible and every entry of $(I - C^T)^{-1}$ is nonnegative.

Now $(I - C)^T = I^T - C^T = I - C^T$, so

$$\det(I - C) = \det((I - C)^T) = \det(I - C^T) \neq 0,$$

which shows that $I - C$ is invertible. Using the hint with $A = I - C$,

$$(A^{-1})^T = (A^T)^{-1} = (I - C^T)^{-1},$$

and transposing both sides gives

$$(I - C)^{-1} = A^{-1} = ((I - C^T)^{-1})^T.$$

Since $(I - C^T)^{-1}$ has nonnegative entries, so does its transpose. Hence $I - C$ is invertible and has nonnegative entries.