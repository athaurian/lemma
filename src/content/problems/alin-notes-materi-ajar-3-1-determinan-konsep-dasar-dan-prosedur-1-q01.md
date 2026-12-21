---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 1
question_label: "Pre-test"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 5-6)"
rubric_files: []
has_diagram: true
---

## Problem

Pre-test

Jawablah pertanyaan-pertanyaan berikut ini:

1. Tentukan diagram venn mana yang merepresentasikan fungsi.

![Three arrow diagrams from the set 1, 2, 3 to the set A, B, C. The first maps 1 to A, 2 to C and 3 to B. The second maps 1 to A and 2 to both B and C. The third maps 1 to A, 2 to C and 3 to C](/diagrams/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q01-fig1.svg)

2. Tentukan determinan matriks 2x2 berikut ini.

$$A=\begin{bmatrix}1&2\\0&0\end{bmatrix},\qquad B=\begin{bmatrix}1&2\\2&4\end{bmatrix},\qquad C=\begin{bmatrix}1&0\\2&0\end{bmatrix}$$

## Hint

For part 1, a relation is a function when every element of the domain has exactly one arrow leaving it. For part 2, use $\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc$.

## Solution

1. A relation from $\{1,2,3\}$ to $\{A,B,C\}$ is a function when each of $1$, $2$, $3$ is mapped to exactly one element.

- First diagram: every element of the domain has exactly one arrow, so it **is a function**.
- Second diagram: $2$ is mapped to both $B$ and $C$, so it **is not a function**.
- Third diagram: every element of the domain has exactly one arrow ($1 \to A$, $2 \to C$, $3 \to C$), so it **is a function**.

2. $\det(A) = 1\cdot 0 - 2\cdot 0 = 0$, $\det(B) = 1\cdot 4 - 2\cdot 2 = 0$, and $\det(C) = 1\cdot 0 - 0\cdot 2 = 0$, so $\det(A)=\det(B)=\det(C)=0$.

The slide's answer key reads "det(A) = det(B) = det(C) = 0" and asks: matriks seperti apa yang determinannya $0$? These three are zero-determinant matrices of the usual kinds: $A$ has a zero row, $B$ has proportional rows, and $C$ has a zero column.

