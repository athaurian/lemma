---
id: "alin-notes-materi-ajar-2-2-inverse-matriks-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.2 Inverse Matriks"
paper_slug: "alin-notes-materi-ajar-2-2-inverse-matriks"
question_number: 7
question_label: "Contoh 3: matriks ortogonal"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-2-2-inverse-matriks-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_2 Inverse Matriks.pdf (p. 18)"
rubric_files: []
has_diagram: false
audit_notes:
  - "PDF page 18 leaves the entries of A^{-1} and B^{-1} blank. The hidden text layer contains A^T, A^{-1}, B^T and B^{-1}, which agree with the computed values."
---

## Problem

Matriks ortogonal

Definisi 2.15: Matriks ortogonal

Matriks $A$ ortogonal jika dan hanya jika $A^T = A^{-1}$

Contoh 3: matriks ortogonal

$$A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \qquad A^{-1} = \ldots$$

$$B = \begin{pmatrix} \frac{1}{2}\sqrt{2} & -\frac{1}{2}\sqrt{2} \\ \frac{1}{2}\sqrt{2} & \frac{1}{2}\sqrt{2} \end{pmatrix}, \qquad B^{-1} = \ldots$$

Sifat: Jika $A$ adalah matriks orthogonal, maka $(A^{-1})^T = (A^T)^{-1}$

## Hint

Compute each inverse with the $2 \times 2$ formula and compare it with the transpose. A matrix is orthogonal exactly when those two agree.

## Solution

For $A$: $\det A = 0 \cdot 0 - (-1) \cdot 1 = 1$, so

$$A^{-1} = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = A^T.$$

For $B$: writing $s = \frac{1}{2}\sqrt{2}$, we have $B = \begin{pmatrix} s & -s \\ s & s \end{pmatrix}$ and $\det B = s \cdot s - (-s) \cdot s = 2s^2 = 1$, so

$$B^{-1} = \begin{pmatrix} s & s \\ -s & s \end{pmatrix} = B^T.$$

Both matrices satisfy $A^T = A^{-1}$, so both are orthogonal.

The stated property also holds: if $A^{-1} = A^T$, then $(A^{-1})^T = (A^T)^T = A$ and $(A^T)^{-1} = (A^{-1})^{-1} = A$.
