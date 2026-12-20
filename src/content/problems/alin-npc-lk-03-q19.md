---
id: "alin-npc-lk-03-q19"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Determinan (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 19
question_label: "B5"
points: null
language: "id"
topics:
  - "linear-systems"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK3/LK03_Determinan_Rev01_Sep2025.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

5. Bandingkan metode-metode untuk mencari solusi SPL berikut ini:

1. Eliminasi Gauss Jordan
2. Menggunakan metode invers $x = A^{-1}b$
3. Aturan Cramer

Jelaskan dalam kasus seperti apa metode tersebut cocok digunakan?

## Hint

Compare the assumptions each method requires (shape of the matrix, invertibility) and the amount of work each one does.

## Solution

Eliminasi Gauss-Jordan works on any system, square or not, and on any right-hand side. It reduces the augmented matrix to reduced row echelon form, which shows directly whether the system is inconsistent, has a unique solution, or has free variables. Its cost is about $O(n^3)$ operations for an $n \times n$ system. It is the right default for general systems, for rectangular matrices, and for checking consistency.

The inverse method requires $A$ to be square with $\det(A) \neq 0$, and then $x = A^{-1}b$. Forming $A^{-1}$ costs about $O(n^3)$ operations plus $O(n^2)$ for the product. It is convenient when $A^{-1}$ is needed for its own sake, or when several systems with the same coefficient matrix and different right-hand sides must be solved, since the inverse is computed once. For a single system it does more work than necessary and can amplify rounding errors when $A$ is nearly singular.

Aturan Cramer also requires $A$ square with $\det(A) \neq 0$, and it gives $x_i = \det(A_i)/\det(A)$. It requires $n + 1$ determinants. With cofactor expansion this is about $O(n \cdot n!)$ operations, which is only practical for small $n$, such as $2 \times 2$ or $3 \times 3$. It is also the natural choice when the solution is wanted as a symbolic formula in the entries, or when a proof needs the explicit ratio of determinants. It is a poor choice for large numerical systems.

All three agree whenever $A$ is invertible, but Gauss-Jordan applies to the widest class of systems and Cramer's rule is the least efficient for large $n$.
