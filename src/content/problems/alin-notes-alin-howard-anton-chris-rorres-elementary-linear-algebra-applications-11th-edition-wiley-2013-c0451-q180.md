---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q180"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q180.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 494 / book p. 480)"
rubric_files: []
has_diagram: false
---

## Problem

14. Let $B = \{v_1, v_2, v_3, v_4\}$ be a basis for a vector space $V$. Find the matrix with respect to $B$ for the linear operator $T : V \to V$ defined by $T(v_1) = v_2$, $T(v_2) = v_3$, $T(v_3) = v_4$, $T(v_4) = v_1$.

## Hint

Each column is the coordinate vector $[T(v_j)]_B$. Since $T(v_j)$ is another basis vector, each column is a standard basis vector of $\mathbb{R}^4$.

## Solution

$[T(v_1)]_B = e_2$, $[T(v_2)]_B = e_3$, $[T(v_3)]_B = e_4$, and $[T(v_4)]_B = e_1$, so
$$[T]_B = \begin{bmatrix} 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{bmatrix}.$$
