---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 15
question_label: "Contoh matriks 2x2"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 54)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Handwritten note page inside the slide deck. The general formula recorded there is det(A) = (-1)^s / (k1 k2 ... kr) for s row swaps and scalar factors k1 ... kr."
---

## Problem

Contoh matriks 2x2: Hitung determinan dengan obe

$$A=\begin{pmatrix}3&1\\1&2\end{pmatrix}$$

## Hint

Reduce $A$ to the identity with elementary row operations, tracking how many row swaps and scalar multiplications you use. Each swap changes the sign and each multiplication by $k$ multiplies the determinant by $k$.

## Solution

Reduce $A$ to $I$:

$$A=\begin{pmatrix}3&1\\1&2\end{pmatrix}\xrightarrow{R_1\leftrightarrow R_2}\begin{pmatrix}1&2\\3&1\end{pmatrix}\xrightarrow{R_2\leftarrow R_2-3R_1}\begin{pmatrix}1&2\\0&-5\end{pmatrix}\xrightarrow{R_2\leftarrow -\frac15 R_2}\begin{pmatrix}1&2\\0&1\end{pmatrix}\xrightarrow{R_1\leftarrow R_1-2R_2}\begin{pmatrix}1&0\\0&1\end{pmatrix}=I.$$

Here there is $s=1$ row swap and one scalar multiplication with $k=-\frac15$, so

$$\det(A)=\frac{(-1)^s}{k}=\frac{(-1)^1}{-\frac15}=5.$$

Check: $\det(A)=3\cdot2-1\cdot1=5$.

A common error is to write $\det\left(\tfrac1A\right)$. The valid statement is $\det(A^{-1})=1/\det(A)$.
