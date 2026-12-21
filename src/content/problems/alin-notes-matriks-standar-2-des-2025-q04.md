---
id: "alin-notes-matriks-standar-2-des-2025-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Matriks Standar Operator Linear di Rn"
paper_slug: "alin-notes-matriks-standar-2-des-2025"
question_number: 4
question_label: "Contoh 13"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-matriks-standar-2-des-2025-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Matriks standar 2 des 2025.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (annotated slides) from the Aljabar Linear course. No rubric or answer key file exists."
  - "Academic year and term are not printed on the slides; the deck is dated 3 Des 2025."
  - "The two panels are drawn as vector figures with labels only; each panel is transcribed as the mapping its labels show. The slide leaves both standard matrices blank."
---

## Problem

Contoh 13 Ekspansi searah sumbu-x & sumbu-y

Terhadap sumbu-x: $\mathbf{a} = (x, y)$, $T(\mathbf{a}) = (kx, y)$, matriks standard .....

Terhadap sumbu-y: $\mathbf{a} = (x, y)$, $T(\mathbf{a}) = (x, ky)$, matriks standard .....

## Hint

Expansion along an axis does not modify the coordinate on the other axis and multiplies the coordinate along that axis by $k$. Read the images of $\mathbf{e}_1$ and $\mathbf{e}_2$ off the mapping in each panel.

## Solution

Terhadap sumbu-x: $T(x, y) = (kx, y)$. Then

$$T(\mathbf{e}_1) = (k, 0), \qquad T(\mathbf{e}_2) = (0, 1), \qquad [T] = \begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}.$$

Terhadap sumbu-y: $T(x, y) = (x, ky)$. Then

$$T(\mathbf{e}_1) = (1, 0), \qquad T(\mathbf{e}_2) = (0, k), \qquad [T] = \begin{bmatrix} 1 & 0 \\ 0 & k \end{bmatrix}.$$
