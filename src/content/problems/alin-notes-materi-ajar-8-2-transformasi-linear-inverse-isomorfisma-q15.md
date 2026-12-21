---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 15
question_label: "Contoh 17"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 30)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Two different slides are labelled Contoh 17. This one is the similarity example on p. 30."
---

## Problem

Contoh 17: dua matriks similar

Diberikan

$$A = \begin{bmatrix} 1 & 1 \\ 2 & 3 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 \\ 1 & 3 \end{bmatrix}, \qquad P = \begin{bmatrix} \frac{1}{4} & 0 \\ 0 & \frac{1}{2} \end{bmatrix}, \qquad P^{-1} = \begin{bmatrix} 4 & 0 \\ 0 & 2 \end{bmatrix}.$$

Tunjukkan bahwa $A$ dan $B$ saling similar, yaitu $A = PBP^{-1}$.

## Hint

First check that the printed $P^{-1}$ is really the inverse of $P$. Then compute $PB$ and multiply the result by $P^{-1}$.

## Solution

The printed matrices are inverse to each other:

$$P P^{-1} = \begin{bmatrix} \frac{1}{4} & 0 \\ 0 & \frac{1}{2} \end{bmatrix}\begin{bmatrix} 4 & 0 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

Now

$$PB = \begin{bmatrix} \frac{1}{4} & 0 \\ 0 & \frac{1}{2} \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 1 & 3 \end{bmatrix} = \begin{bmatrix} \frac{1}{4} & \frac{1}{2} \\ \frac{1}{2} & \frac{3}{2} \end{bmatrix},$$

and

$$PBP^{-1} = \begin{bmatrix} \frac{1}{4} & \frac{1}{2} \\ \frac{1}{2} & \frac{3}{2} \end{bmatrix}\begin{bmatrix} 4 & 0 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 2 & 3 \end{bmatrix} = A.$$

Equivalently, $B = P^{-1}AP$:

$$P^{-1}AP = \begin{bmatrix} 4 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} \frac{1}{4} & 0 \\ 0 & \frac{1}{2} \end{bmatrix} = \begin{bmatrix} 4 & 4 \\ 4 & 6 \end{bmatrix}\begin{bmatrix} \frac{1}{4} & 0 \\ 0 & \frac{1}{2} \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 1 & 3 \end{bmatrix} = B.$$

So $A$ and $B$ are similar.
