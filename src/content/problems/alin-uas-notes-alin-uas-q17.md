---
id: "alin-uas-notes-alin-uas-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 17
question_label: "Diagonalisasi A^n"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 15)"
rubric_files: []
has_diagram: false
---

## Problem

A dapat didiagonalkan, bagaimana diagonalisasi $A^n$?

## Hint

Write $A = PDP^{-1}$ with $D$ diagonal, and check what happens to the two inner factors when you multiply $A$ by itself.

## Solution

If $A$ is diagonalizable, then $A = PDP^{-1}$ with $D = \operatorname{diag}(\lambda_1, \dots, \lambda_k)$ diagonal and $P$ invertible. Then
$$A^n = PD^nP^{-1}, \qquad D^n = \operatorname{diag}(\lambda_1^n, \dots, \lambda_k^n).$$

**Proof by induction.** For $n = 1$ this is just $A = PDP^{-1}$. If $A^n = PD^nP^{-1}$, then
$$A^{n+1} = A\,A^n = (PDP^{-1})(PD^nP^{-1}) = PD\,(P^{-1}P)\,D^nP^{-1} = PD^{n+1}P^{-1}.$$

Concretely, as in the notes:
$$A^2 = (PDP^{-1})(PDP^{-1}) = PD^2P^{-1}, \qquad A^3 = PD^2P^{-1} \cdot PDP^{-1} = PD^3P^{-1}.$$

The point is that $D^n$ is trivial to compute (raise each diagonal entry to the $n$-th power), so $A^n$ reduces to two matrix multiplications by $P$ and $P^{-1}$.