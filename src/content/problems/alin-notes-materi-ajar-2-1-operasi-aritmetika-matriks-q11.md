---
id: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.1 Operasi Aritmetika Matriks"
paper_slug: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks"
question_number: 11
question_label: "Contoh untuk (AB)^T = B^T A^T dan (ABC)^T"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_1 Operasi Aritmetika Matriks.pdf (p. 34)"
rubric_files: []
has_diagram: false
---

## Problem

Sifat-sifat transpose matriks

$$(AB)^T = B^T A^T$$

- Berikan contoh untuk meyakinkan $(AB)^T = B^T A^T$
- $(ABC)^T = \ldots$

## Hint

Use the rule twice, first on $(AB)C$ and then on the two factors of the inner transpose. For the example, pick two small matrices and compute both sides.

## Solution

Example with

$$A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad B = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$$

Then

$$AB = \begin{pmatrix} 1 \cdot 2 + 2 \cdot 0 & 1 \cdot 1 + 2 \cdot 3 \\ 3 \cdot 2 + 4 \cdot 0 & 3 \cdot 1 + 4 \cdot 3 \end{pmatrix} = \begin{pmatrix} 2 & 7 \\ 6 & 15 \end{pmatrix}, \qquad (AB)^T = \begin{pmatrix} 2 & 6 \\ 7 & 15 \end{pmatrix}$$

and

$$B^T A^T = \begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix} \begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix} = \begin{pmatrix} 2 \cdot 1 + 0 \cdot 2 & 2 \cdot 3 + 0 \cdot 4 \\ 1 \cdot 1 + 3 \cdot 2 & 1 \cdot 3 + 3 \cdot 4 \end{pmatrix} = \begin{pmatrix} 2 & 6 \\ 7 & 15 \end{pmatrix}$$

Both sides are equal.

For three factors, apply the rule twice:

$$(ABC)^T = ((AB)C)^T = C^T (AB)^T = C^T B^T A^T$$

The order of the factors is reversed. Matrix multiplication is not commutative, which is why the order matters here.
