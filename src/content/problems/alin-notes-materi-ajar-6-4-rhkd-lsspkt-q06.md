---
id: "alin-notes-materi-ajar-6-4-rhkd-lsspkt-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.4 RHKD LSSPKT"
paper_slug: "alin-notes-materi-ajar-6-4-rhkd-lsspkt"
question_number: 6
question_label: "Latihan"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_4 RHKD LSSPKT.pdf (pp. 26-27)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slides carry handwritten answers, including the full answer to question 5 on p. 27. The solutions here are written out and justified independently."
---

## Problem

**(1)** Mengapa persamaan normal konsisten?

**(2)** Mengapa persamaan normal mempunyai matriks koefisien persegi?

**(3)** Apakah $A^T$ dalam persamaan normal $A^T A x = A^T b$ bisa dicoret saja? Kan muncul di kedua ruas

**(4)** Jika $Ax = b$ konsisten, apakah mempunyai solusi kuadrat terkecil?

**(5)** B/S: Himpunan kolom-kolom $A$ bebas linear, maka LSS untuk SPL $Ax = b$ adalah $x = A^{-1} b$.

## Hint

For questions 1 and 2, let $A$ be an $m \times n$ matrix and count rows and columns. For questions 3 and 5, ask when $A$ or $A^T$ is invertible. For question 4, compare with the definition of the least squares solution.

## Solution

**1.** Write $b = \operatorname{proy}_{\operatorname{Coll}(A)} b + e$, where $e \in \operatorname{Coll}(A)^\perp = \operatorname{Null}(A^T)$. The projection lies in $\operatorname{Coll}(A)$, so choose $x_0$ with $Ax_0 = \operatorname{proy}_{\operatorname{Coll}(A)} b$. Then

$$A^T b = A^T(Ax_0 + e) = A^T A x_0,$$

so the normal system has the solution $x_0$ and is consistent. Equivalently, $A^T b \in \operatorname{Coll}(A^T) = \operatorname{Coll}(A^T A)$.

**2.** Let $A$ be $m \times n$. Then $A^T$ is $n \times m$, so $A^T A$ is $n \times n$ and $A^T b$ is $n \times 1$. The normal system has $n$ equations and $n$ unknowns, the components of $x$.

**3.** Tidak. Cancelling $A^T$ means multiplying on the left by $(A^T)^{-1}$, which exists only when $A$ is square and invertible. In general $A$ need not be square, and the two systems are not equivalent. The normal system is always consistent, while $Ax = b$ may not be. Example: for $A = \begin{bmatrix}1\\1\end{bmatrix}$ and $b = \begin{bmatrix}1\\2\end{bmatrix}$ the normal system is $2x = 3$ with $x = \frac{3}{2}$, but $Ax = b$ has no solution. When $A$ is square and invertible, cancelling is valid and gives $x = A^{-1}b$.

**4.** Ya. If $Ax = b$ is consistent, any solution has residual $0$, and $\lVert Ax - b \rVert \ge 0$ for every $x$. Every solution of $Ax = b$ is a least squares solution, and every least squares solution has residual $0$, which forces $Ax = b$. The least squares solution is unique when the columns of $A$ are linearly independent.

**5.** Salah. Independent columns make $A^T A$ invertible, and the least squares solution is then $x = (A^T A)^{-1} A^T b$, not $x = A^{-1}b$. The matrix $A$ itself has an inverse only when it is square. Example: $A = \begin{bmatrix}1\\1\end{bmatrix}$ and $b = \begin{bmatrix}1\\2\end{bmatrix}$. The columns are independent and the least squares solution is $x = \frac{3}{2}$, but $A^{-1}$ does not exist. If $A$ happens to be square and invertible, then $(A^T A)^{-1} A^T = A^{-1}$ and both formulas agree.
