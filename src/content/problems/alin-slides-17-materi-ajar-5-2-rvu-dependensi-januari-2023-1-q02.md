---
id: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum: Dependensi Linier, Himpunan Perentang, Basis dan Dimensi (Materi Ajar 5_2, Jan 2023)"
paper_slug: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1"
question_number: 2
question_label: "Contoh: himpunan bebas linier"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/17_Materi Ajar 5_2 RVU Dependensi Januari 2023 (1).pdf (pp. 9-10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Worked example from the Ruang Vektor Umum (Materi Ajar 5_2) deck spanning pages 9-10; the slide prints the solution (alpha1, alpha2, alpha3) = (0, 0, 0)."
---

## Problem

Apakah himpunan berikut ini bebas linier?

$$S = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}, \qquad \mathbf{v}_1 = (2, 1, 0),\ \mathbf{v}_2 = (1, 1, 1),\ \mathbf{v}_3 = (2, 1, 1)$$

## Hint

Form the homogeneous system with coefficient matrix $A$ whose columns are $\mathbf{v}_1$, $\mathbf{v}_2$, $\mathbf{v}_3$. If the only solution is the trivial one, $S$ is linearly independent. If there is a free variable, $S$ is linearly dependent.

## Solution

The homogeneous system is $\alpha_1 \mathbf{v}_1 + \alpha_2 \mathbf{v}_2 + \alpha_3 \mathbf{v}_3 = \mathbf{0}$, that is,

$$ \alpha_1(2, 1, 0) + \alpha_2(1, 1, 1) + \alpha_3(2, 1, 1) = (0, 0, 0), $$

which gives

$$ 2\alpha_1 + \alpha_2 + 2\alpha_3 = 0, \qquad \alpha_1 + \alpha_2 + \alpha_3 = 0, \qquad \alpha_2 + \alpha_3 = 0. $$

The coefficient matrix is

$$ A = \begin{bmatrix} 2 & 1 & 2 \\ 1 & 1 & 1 \\ 0 & 1 & 1 \end{bmatrix}. $$

From $\alpha_2 + \alpha_3 = 0$ we get $\alpha_2 = -\alpha_3$. The second equation then gives $\alpha_1 = 0$, and the first gives $-\alpha_3 + 2\alpha_3 = \alpha_3 = 0$, so also $\alpha_2 = 0$. The only solution is $(\alpha_1, \alpha_2, \alpha_3) = (0, 0, 0)$, which the slide prints, so $S$ is linearly independent (bebas linier). Equivalently, $\det(A) = 1 \neq 0$.
