---
id: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Operasi Matriks (Materi Ajar 2_1, Jan 2023)"
paper_slug: "alin-slides-05-materi-ajar-2-1-operasi-matriks-januari-2023-3"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/05_Materi Ajar 2-1_Operasi Matriks Januari 2023 (3).pdf (p. 33)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The numeric example is checked with SymPy, but the general identity is the main answer, so the entry is self-derived."
---

## Problem

Sifat-sifat transpose matriks

4. $(AB)^T = B^T A^T$

- Berikan contoh untuk meyakinkan $(AB)^T = B^T A^T$
- $(ABC)^T = \ldots$

## Hint

Use the rule twice, first on $(AB)C$ and then on the two factors of the inner transpose. For the example, pick two small matrices and compute both sides.

## Solution

Example with

$$A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 1 \\ 2 & -1 \end{pmatrix}.$$

Then

$$AB = \begin{pmatrix} 1 \cdot 0 + 2 \cdot 2 & 1 \cdot 1 + 2 \cdot (-1) \\ 3 \cdot 0 + 4 \cdot 2 & 3 \cdot 1 + 4 \cdot (-1) \end{pmatrix} = \begin{pmatrix} 4 & -1 \\ 8 & -1 \end{pmatrix}, \qquad (AB)^T = \begin{pmatrix} 4 & 8 \\ -1 & -1 \end{pmatrix}$$

and

$$B^T A^T = \begin{pmatrix} 0 & 2 \\ 1 & -1 \end{pmatrix} \begin{pmatrix} 1 & 3 \\ 2 & 4 \end{pmatrix} = \begin{pmatrix} 0 \cdot 1 + 2 \cdot 2 & 0 \cdot 3 + 2 \cdot 4 \\ 1 \cdot 1 + (-1) \cdot 2 & 1 \cdot 3 + (-1) \cdot 4 \end{pmatrix} = \begin{pmatrix} 4 & 8 \\ -1 & -1 \end{pmatrix}.$$

Both sides agree.

For three factors, apply the rule twice:

$$(ABC)^T = ((AB)C)^T = C^T (AB)^T = C^T B^T A^T.$$

The order of the factors is reversed, because matrix multiplication is not commutative.
