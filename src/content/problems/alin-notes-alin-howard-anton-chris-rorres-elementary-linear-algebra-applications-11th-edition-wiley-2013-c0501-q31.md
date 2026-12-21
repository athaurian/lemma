---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q31.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

Let $L : M_{22} \to M_{22}$ be the linear operator that is defined by $L(M) = M^T$. Find the matrix for $L$ with respect to the standard basis for $M_{22}$.

## Hint

Apply $L$ to each of $E_{11}$, $E_{12}$, $E_{21}$, $E_{22}$ and express the result in coordinates.

## Solution

Use the standard basis $E_{11}, E_{12}, E_{21}, E_{22}$ of $M_{22}$, ordered as usual. Then
$$L(E_{11}) = E_{11}, \quad L(E_{12}) = E_{21}, \quad L(E_{21}) = E_{12}, \quad L(E_{22}) = E_{22}.$$
Recording each image as a coordinate column gives
$$[L] = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$
It acts on the coordinate vector $(a, b, c, d)^T$ of $M = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ by returning $(a, c, b, d)^T$, the coordinates of $M^T$.
