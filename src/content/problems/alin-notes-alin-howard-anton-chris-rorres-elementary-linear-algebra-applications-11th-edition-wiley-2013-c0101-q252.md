---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q252"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 143)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $A$ is invertible, then $\text{adj}(A)$ is invertible and

$$[\text{adj}(A)]^{-1} = \frac{1}{\det(A)}A = \text{adj}(A^{-1})$$

## Hint

Start from the identity $A\,\text{adj}(A) = \det(A)I$, and apply it to $A^{-1}$ as well.

## Solution

For every $n \times n$ matrix $A$,

$$A\,\text{adj}(A) = \det(A)I_n = \text{adj}(A)A.$$

If $A$ is invertible, then $\det(A) \neq 0$, so dividing by $\det(A)$ gives

$$\text{adj}(A)\left(\frac{1}{\det(A)}A\right) = I_n = \left(\frac{1}{\det(A)}A\right)\text{adj}(A).$$

Hence $\text{adj}(A)$ is invertible, with

$$[\text{adj}(A)]^{-1} = \frac{1}{\det(A)}A.$$

Now apply the same conclusion to the invertible matrix $A^{-1}$. Since $\det(A^{-1}) = 1/\det(A)$ and $(A^{-1})^{-1} = A$,

$$\text{adj}(A^{-1}) = \det(A^{-1})(A^{-1})^{-1} = \frac{1}{\det(A)}A.$$

Combining the two equalities gives

$$[\text{adj}(A)]^{-1} = \frac{1}{\det(A)}A = \text{adj}(A^{-1}).$$
