---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-5 (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve"
question_number: 8
question_label: "08"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (NVE).pdf (p. 20)"
---

## Problem

Matriks $A$ dapat didiagonalisasi dan matriks hasil diagonalisasinya tunggal, maka $A$ hanya memiliki satu nilai eigen

## Hint

If two eigenvalues were different, the diagonal matrix could be rearranged into a different one.

## Solution

**Benar** (true). Suppose $A = PDP^{-1}$ with $D$ diagonal, and suppose the diagonal matrix $D$ is unique. The diagonal entries of $D$ are the eigenvalues of $A$. If $A$ had two distinct eigenvalues, say $\lambda_1 \neq \lambda_2$, then $D$ would contain both $\lambda_1$ and $\lambda_2$ on its diagonal, and swapping the corresponding two columns of $P$ would produce a different diagonal matrix $D'$ with $A = P'D'P'^{-1}$, contradicting uniqueness. Hence all diagonal entries of $D$ coincide, $D = \lambda I$, and $A$ has exactly one eigenvalue $\lambda$.
