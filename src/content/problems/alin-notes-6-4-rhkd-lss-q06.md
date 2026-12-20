---
id: "alin-notes-6-4-rhkd-lss-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.4 Ruang Hasil Kali Dalam (Kuadrat Terkecil)"
paper_slug: "alin-notes-6-4-rhkd-lss"
question_number: 6
question_label: "Latihan 10"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/6.4 RHKD LSS.pdf (p. 25)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints short answers under each question. The solution restates and justifies them."
---

## Problem

- Bagaimana penyelesaian kuadrat terkecilnya jika spl $Ax = b$ konsisten?
- Diberikan spl tidak konsisten $Ax = b$. Kapan kita dapat menentukan penyelesaian kuadrat terkecilnya dengan menghitung $x = (A^T A)^{-1} (A^T b)$?

## Hint

A least squares solution minimizes $\lVert Ax - b \rVert$. Compare with the case where the residual is already zero, and ask when $A^T A$ is invertible.

## Solution

**Jika $Ax = b$ konsisten.** For any vector $x$ with $Ax = b$, $\lVert Ax - b \rVert = 0$, the smallest possible value. Hence the least squares solutions are exactly the solutions of $Ax = b$.

**Jika $Ax = b$ tidak konsisten.** The expression $x = (A^T A)^{-1} A^T b$ can be evaluated when $A^T A$ is invertible. For a real matrix $A$, $\operatorname{Null}(A^T A) = \operatorname{Null}(A)$, so $A^T A$ is invertible exactly when the columns of $A$ are linearly independent. In that case the least squares solution is unique and equals $(A^T A)^{-1} A^T b$. If the columns are dependent, $A^T A$ is singular and the formula cannot be used, though the normal system still has infinitely many solutions.