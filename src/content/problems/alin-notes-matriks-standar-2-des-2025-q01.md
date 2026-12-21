---
id: "alin-notes-matriks-standar-2-des-2025-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Matriks Standar Operator Linear di Rn"
paper_slug: "alin-notes-matriks-standar-2-des-2025"
question_number: 1
question_label: "Pencerminan terhadap garis y = -x"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-matriks-standar-2-des-2025-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Matriks standar 2 des 2025.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (annotated slides) from the Aljabar Linear course. No rubric or answer key file exists."
  - "Academic year and term are not printed on the slides; the deck is dated 3 Des 2025."
  - "The solution is handwritten on the slide and was transcribed from the page render."
---

## Problem

Tentukan $[T]$ Pencerminan terhadap garis $y = -x$

## Hint

A reflection is linear, so its standard matrix has columns $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$. Reflect each standard basis vector across the line $y = -x$ and use the images as the columns.

## Solution

Reflecting the point $(x, y)$ across the line $y = -x$ gives $(-y, -x)$. Apply this to the standard basis vectors of $\mathbb{R}^2$:

$$T(\mathbf{e}_1) = T(1, 0) = (0, -1), \qquad T(\mathbf{e}_2) = T(0, 1) = (-1, 0).$$

These images are the columns of the standard matrix:

$$[T] = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}.$$
