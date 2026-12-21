---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q196"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 196
question_label: "4"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q196.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 235)"
rubric_files: []
has_diagram: false
---

## Problem

Repeat the directions of Exercise 3 with the same vector $\mathbf{w}$, but with
$$\mathbf{u}_1 = \begin{bmatrix} -3 \\ 0 \\ -3 \end{bmatrix}, \quad \mathbf{u}_2 = \begin{bmatrix} -3 \\ 2 \\ -1 \end{bmatrix}, \quad \mathbf{u}_3 = \begin{bmatrix} 1 \\ 6 \\ -1 \end{bmatrix}$$
$$\mathbf{u}_1' = \begin{bmatrix} -6 \\ -6 \\ 0 \end{bmatrix}, \quad \mathbf{u}_2' = \begin{bmatrix} -2 \\ -6 \\ 4 \end{bmatrix}, \quad \mathbf{u}_3' = \begin{bmatrix} -2 \\ -3 \\ 7 \end{bmatrix}$$

## Hint

Again $P_{B \to B'} = (U')^{-1}U$, with $\mathbf{w} = (-5, 8, -5)$.

## Solution

(a)
$$P_{B \to B'} = (U')^{-1}U = \begin{bmatrix} 3/4 & 3/4 & 1/12 \\ -3/4 & -17/12 & -17/12 \\ 0 & 2/3 & 2/3 \end{bmatrix}.$$

(b) Solving $U[\mathbf{w}]_B = \mathbf{w}$ gives $[\mathbf{w}]_B = (1, 1, 1)^T$. Then
$$[\mathbf{w}]_{B'} = P_{B \to B'}[\mathbf{w}]_B = \begin{bmatrix} 19/12 \\ -43/12 \\ 4/3 \end{bmatrix}.$$

(c) Directly, $\mathbf{w} = \tfrac{19}{12}\mathbf{u}_1' - \tfrac{43}{12}\mathbf{u}_2' + \tfrac{4}{3}\mathbf{u}_3'$, which agrees.
