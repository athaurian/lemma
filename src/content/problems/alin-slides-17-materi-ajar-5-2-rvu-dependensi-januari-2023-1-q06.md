---
id: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum: Dependensi Linier, Himpunan Perentang, Basis dan Dimensi (Materi Ajar 5_2, Jan 2023)"
paper_slug: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1"
question_number: 6
question_label: "Matriks koordinat R^3"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/17_Materi Ajar 5_2 RVU Dependensi Januari 2023 (1).pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the Ruang Vektor Umum (Materi Ajar 5_2) deck; the slide prints both coordinate vectors."
---

## Problem

Matriks koordinat

Diberikan dua basis berbeda dari $\mathbb{R}^3$:

$$ B_1 = \{\mathbf{i}, \mathbf{j}, \mathbf{k}\}, \qquad B_2 = \{(0,0,1), (0,1,0), (1,1,1)\} $$

- Nyatakan $\mathbf{a} = (1, 2, 3)$ sebagai kombinasi linier vektor-vektor basis.
- Nyatakan matriks koordinat $\mathbf{a}$ relatif terhadap dua basis tersebut.

## Hint

The coordinates relative to a basis $B = \{\mathbf{v}_1, \dots, \mathbf{v}_n\}$ are the scalars $c_1, \dots, c_n$ in $\mathbf{a} = c_1\mathbf{v}_1 + \dots + c_n\mathbf{v}_n$. For $B_1$ they are immediate. For $B_2$ compare the three components and solve the small triangular system.

## Solution

Relative to $B_1 = \{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$:

$$ \mathbf{a} = 1\mathbf{i} + 2\mathbf{j} + 3\mathbf{k}, \qquad [\mathbf{a}]_{B_1} = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}. $$

Relative to $B_2$, write

$$ \mathbf{a} = \alpha_1(0,0,1) + \alpha_2(0,1,0) + \alpha_3(1,1,1) = (\alpha_3, \alpha_2 + \alpha_3, \alpha_1 + \alpha_3). $$

Comparing with $(1, 2, 3)$ gives the triangular system

$$ \alpha_3 = 1, \qquad \alpha_2 + \alpha_3 = 2, \qquad \alpha_1 + \alpha_3 = 3, $$

whose solution is $\alpha_1 = 2$, $\alpha_2 = 1$, and $\alpha_3 = 1$:

$$ \mathbf{a} = 2(0,0,1) + 1(0,1,0) + 1(1,1,1), \qquad [\mathbf{a}]_{B_2} = \begin{bmatrix} 2 \\ 1 \\ 1 \end{bmatrix}. $$

The slide prints the same two coordinate vectors.
