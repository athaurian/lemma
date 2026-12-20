---
id: "alin-notes-2-a-aljabar-matriks-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.a Aljabar Matriks"
paper_slug: "alin-notes-2-a-aljabar-matriks"
question_number: 1
question_label: "Tentukan trace (A), A + B, B - A, A + C"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-2-a-aljabar-matriks-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.a Aljabar Matriks.pdf (p. 15)"
rubric_files: []
has_diagram: false
---

## Problem

$$A = \begin{pmatrix} 10 & 22 \\ 1 & -1 \end{pmatrix}, \quad B = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}, \quad C = \begin{pmatrix} 1 \\ 0 \\ 5 \end{pmatrix}$$

Tentukan:

- $\text{trace}(A)$
- $A + B$
- $B - A$
- $A + C$

## Hint

The trace adds the entries on the main diagonal. Addition and subtraction work entry by entry, and only for matrices with the same order.

## Solution

The trace of a square matrix is the sum of its main diagonal entries:

$$\text{trace}(A) = 10 + (-1) = 9.$$

Entrywise addition and subtraction give

$$A + B = \begin{pmatrix} 10 + 2 & 22 + 1 \\ 1 + 1 & -1 + 2 \end{pmatrix} = \begin{pmatrix} 12 & 23 \\ 2 & 1 \end{pmatrix},$$

$$B - A = \begin{pmatrix} 2 - 10 & 1 - 22 \\ 1 - 1 & 2 - (-1) \end{pmatrix} = \begin{pmatrix} -8 & -21 \\ 0 & 3 \end{pmatrix}.$$

$A + C$ is not defined. $A$ is $2 \times 2$ while $C$ is $3 \times 1$, and matrix addition requires both matrices to have the same order.
