---
id: "alin-notes-materi-ajar-6-4-rhkd-lsspkt-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.4 RHKD LSSPKT"
paper_slug: "alin-notes-materi-ajar-6-4-rhkd-lsspkt"
question_number: 9
question_label: "Latihan 10"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_4 RHKD LSSPKT.pdf (p. 35)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints short answers under each question. The solutions here restate and justify them."
---

## Problem

- Bagaimana penyelesaian kuadrat terkecilnya jika spl $Ax = b$ konsisten?
- Diberikan spl tidak konsisten $Ax = b$. Kapan kita dapat menentukan penyelesaian kuadrat terkecilnya dengan menghitung $x = (A^T A)^{-1} (A^T b)$?

## Hint

A least squares solution minimizes $\lVert Ax - b \rVert$. For the first question, the minimum possible value is $0$. For the second, ask when $A^T A$ is invertible.

## Solution

**Jika $Ax = b$ konsisten.** Every solution $x$ with $Ax = b$ has $\lVert Ax - b \rVert = 0$, the smallest possible value. Hence the least squares solutions are exactly the solutions of $Ax = b$. If the columns of $A$ are linearly independent, that solution is unique.

**Jika $Ax = b$ tidak konsisten.** The formula $x = (A^T A)^{-1} A^T b$ can be evaluated when $A^T A$ is invertible. For a real matrix $A$, $\operatorname{Null}(A^T A) = \operatorname{Null}(A)$, so $A^T A$ is invertible exactly when the columns of $A$ are linearly independent. In that case the least squares solution is unique and equals $(A^T A)^{-1} A^T b$. If the columns are dependent, $A^T A$ is singular, the formula does not apply, and the normal system has a nonzero null space. Every solution of it is then a least squares solution.
