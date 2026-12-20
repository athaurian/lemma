---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-5 (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve"
question_number: 6
question_label: "06"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
rubric_files: []
has_diagram: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (NVE).pdf (p. 16)"
---

## Problem

$A = PDP^{-1}$, maka $D$ adalah matriks diagonal dengan entri diagonalnya berupa nilai eigen dari $A$.

## Hint

Similar matrices share their eigenvalues, and a diagonal matrix displays its eigenvalues on the diagonal.

## Solution

**Benar** (true). If $A = PDP^{-1}$ with $D$ diagonal, then $A$ and $D$ are similar. Similar matrices have the same characteristic polynomial, since

$$\det(A - \lambda I) = \det(PDP^{-1} - \lambda I) = \det\bigl(P(D - \lambda I)P^{-1}\bigr) = \det(D - \lambda I),$$

and hence the same eigenvalues. The eigenvalues of a diagonal matrix are exactly its diagonal entries, so the diagonal entries of $D$ are the eigenvalues of $A$.
