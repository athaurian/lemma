---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q194"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 194
question_label: "2"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q194.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 235)"
rubric_files: []
has_diagram: false
---

## Problem

Repeat the directions of Exercise 1 with the same vector $\mathbf{w}$ but with
$$\mathbf{u}_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \quad \mathbf{u}_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}, \quad \mathbf{u}_1' = \begin{bmatrix} 2 \\ 1 \end{bmatrix}, \quad \mathbf{u}_2' = \begin{bmatrix} -3 \\ 4 \end{bmatrix}$$

## Hint

Here $B$ is the standard basis, so $[\mathbf{w}]_B = \mathbf{w}$ and the transition matrices are read off from the $B'$ vectors.

## Solution

(a) Since $B$ is the standard basis, $P_{B' \to B} = \begin{bmatrix} 2 & -3 \\ 1 & 4 \end{bmatrix}$.

(b) Inverting,
$$P_{B \to B'} = \frac{1}{11}\begin{bmatrix} 4 & 3 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} 4/11 & 3/11 \\ -1/11 & 2/11 \end{bmatrix}.$$

(c) $[\mathbf{w}]_B = (3, -5)^T$, and
$$[\mathbf{w}]_{B'} = P_{B \to B'}\begin{bmatrix} 3 \\ -5 \end{bmatrix} = \begin{bmatrix} -3/11 \\ -13/11 \end{bmatrix}.$$

(d) Directly, $(3,-5) = -\tfrac{3}{11}(2,1) - \tfrac{13}{11}(-3,4)$, which agrees.
