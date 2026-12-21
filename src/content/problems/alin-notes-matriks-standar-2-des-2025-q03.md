---
id: "alin-notes-matriks-standar-2-des-2025-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Matriks Standar Operator Linear di Rn"
paper_slug: "alin-notes-matriks-standar-2-des-2025"
question_number: 3
question_label: "Contoh 7"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-matriks-standar-2-des-2025-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Matriks standar 2 des 2025.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (annotated slides) from the Aljabar Linear course. No rubric or answer key file exists."
  - "Academic year and term are not printed on the slides; the deck is dated 3 Des 2025."
  - "The slide prints the images of i, j, k and the final matrix; the intermediate columns for j and k are shown as results only."
---

## Problem

Contoh 7: $T : \mathbb{R}^3 \to \mathbb{R}^2$ dengan

$$T : \begin{bmatrix} u_1 \\ u_2 \\ u_3 \end{bmatrix} \mapsto \begin{bmatrix} 2u_1 + 3u_2 \\ 4u_3 \end{bmatrix}$$

## Hint

The standard matrix of $T$ has the images of the standard basis vectors $\mathbf{i} = (1,0,0)$, $\mathbf{j} = (0,1,0)$, $\mathbf{k} = (0,0,1)$ of $\mathbb{R}^3$ as its columns. Evaluate the formula at each basis vector.

## Solution

Each column of $[T]$ is the image of one standard basis vector of $\mathbb{R}^3$:

$$T(\mathbf{i}) = \begin{bmatrix} 2 \cdot 1 + 3 \cdot 0 \\ 4 \cdot 0 \end{bmatrix} = \begin{bmatrix} 2 \\ 0 \end{bmatrix}, \qquad T(\mathbf{j}) = \begin{bmatrix} 2 \cdot 0 + 3 \cdot 1 \\ 4 \cdot 0 \end{bmatrix} = \begin{bmatrix} 3 \\ 0 \end{bmatrix}, \qquad T(\mathbf{k}) = \begin{bmatrix} 2 \cdot 0 + 3 \cdot 0 \\ 4 \cdot 1 \end{bmatrix} = \begin{bmatrix} 0 \\ 4 \end{bmatrix}.$$

Place the three images as columns:

$$[T] = \begin{bmatrix} 2 & 3 & 0 \\ 0 & 0 & 4 \end{bmatrix}.$$
