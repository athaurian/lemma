---
id: "alin-notes-7-2b-diagonalisasi-nov-25-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.2b Diagonalisasi (lanjutan)"
paper_slug: "alin-notes-7-2b-diagonalisasi-nov-25"
question_number: 6
question_label: "32"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.2b Diagonalisasi Nov 25.pdf (p. 13)"
rubric_files: []
has_diagram: false
---

## Problem

32. $A$ dapat didiagonalkan, bagaimana diagonalisasi $A^k$? $k$ bilangan cacah

## Hint

Multiply $A = PDP^{-1}$ by itself repeatedly and watch the inner $P^{-1}P$ pairs cancel. Then induct on $k$.

## Solution

Suppose $A = PDP^{-1}$ with $P$ invertible and $D$ diagonal. Then

$$A^2 = (PDP^{-1})(PDP^{-1}) = PD(P^{-1}P)DP^{-1} = PD^2P^{-1}.$$

Claim: $A^k = PD^kP^{-1}$ for every nonnegative integer $k$ (bilangan cacah).

Base case $k = 0$: $A^0 = I = PIP^{-1} = PD^0P^{-1}$.

Inductive step: if $A^k = PD^kP^{-1}$, then

$$A^{k+1} = A^k A = (PD^kP^{-1})(PDP^{-1}) = PD^{k+1}P^{-1}.$$

So the claim is true for all $k$. If $D = \mathrm{diag}(\lambda_1, \dots, \lambda_n)$, then $D^k = \mathrm{diag}(\lambda_1^k, \dots, \lambda_n^k)$, so the same $P$ diagonalizes $A^k$ and its diagonal form is $D^k$. The diagonalizing matrix is $P$, not $P^k$.
