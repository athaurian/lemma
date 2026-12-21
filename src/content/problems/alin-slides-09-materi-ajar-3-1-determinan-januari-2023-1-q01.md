---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 1
question_label: "Pre-test"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 5-6)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The Venn diagrams are redrawn as TikZ from the slide, matching the arrow sets on pages 5 and 6."
---

## Problem

Pre-test

Jawablah pertanyaan-pertanyaan berikut ini:

1. Tentukan diagram Venn mana yang merepresentasikan fungsi.

![Three arrow diagrams from the set 1, 2, 3 to the set A, B, C. The first maps 1 to A, 2 to C and 3 to B. The second maps 1 to A and 2 to both B and C. The third maps 1 to A, 2 to C and 3 to C](/diagrams/alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q01-fig1.svg)

2. Tentukan determinan matriks 2x2 berikut ini.

$$A = \begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}, \qquad C = \begin{pmatrix} 1 & 0 \\ 2 & 0 \end{pmatrix}$$

## Hint

For part 1, a relation is a function when every element of the domain has exactly one arrow leaving it. For part 2, use $\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$.

## Solution

1. A relation from $\{1,2,3\}$ to $\{A,B,C\}$ is a function when each of $1$, $2$, $3$ is mapped to exactly one element.

- First diagram: every domain element has exactly one arrow ($1 \to A$, $2 \to C$, $3 \to B$), so it **is a function**.
- Second diagram: $2$ is mapped to both $B$ and $C$, so it **is not a function**.
- Third diagram: every domain element has exactly one arrow ($1 \to A$, $2 \to C$, $3 \to C$), so it **is a function**.

2. $\det(A) = 1 \cdot 0 - 2 \cdot 0 = 0$, $\det(B) = 1 \cdot 4 - 2 \cdot 2 = 0$, and $\det(C) = 1 \cdot 0 - 0 \cdot 2 = 0$, so $\det(A) = \det(B) = \det(C) = 0$.

The slide's answer key reads $\det(A) = \det(B) = \det(C) = 0$ and asks: matriks seperti apa yang determinannya $0$? The three examples show the usual patterns: $A$ has a zero row, $B$ has proportional rows (row 2 is twice row 1), and $C$ has a zero column. Each pattern forces the determinant to vanish: a zero row or column makes every elementary product zero, and proportional rows make the signed products cancel in pairs.
