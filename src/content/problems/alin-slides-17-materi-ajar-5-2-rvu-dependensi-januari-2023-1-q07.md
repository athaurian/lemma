---
id: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum: Dependensi Linier, Himpunan Perentang, Basis dan Dimensi (Materi Ajar 5_2, Jan 2023)"
paper_slug: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1"
question_number: 7
question_label: "Matriks koordinat P^3"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/17_Materi Ajar 5_2 RVU Dependensi Januari 2023 (1).pdf (p. 26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the Ruang Vektor Umum (Materi Ajar 5_2) deck; the slide prints both coordinate vectors."
---

## Problem

Matriks koordinat

Diberikan dua basis berbeda dari $P^3$:

$$ B_1 = \{1, x, x^2, x^3\}, \qquad B_2 = \{1, x, 2x^2, x^3 + x^2 + 2x + 1\} $$

- Nyatakan $\mathbf{a} = 2x^2 + 5$ sebagai kombinasi linier vektor-vektor basis.
- Nyatakan matriks koordinat $\mathbf{a}$ relatif terhadap dua basis tersebut.

## Hint

$P^3$ is the space of polynomials of degree at most $3$. For $B_1$ read the coefficients of $\mathbf{a}$. For $B_2$ expand the combination and match the coefficients of $1, x, x^2, x^3$ one by one, starting from the highest power.

## Solution

Relative to $B_1 = \{1, x, x^2, x^3\}$:

$$ \mathbf{a} = 5 + 0x + 2x^2 + 0x^3, \qquad [\mathbf{a}]_{B_1} = \begin{bmatrix} 5 \\ 0 \\ 2 \\ 0 \end{bmatrix}. $$

Relative to $B_2$, write

$$ \mathbf{a} = \alpha_1 + \alpha_2 x + \alpha_3(2x^2) + \alpha_4(x^3 + x^2 + 2x + 1). $$

Matching coefficients in

$$ 2x^2 + 5 = (\alpha_1 + \alpha_4) + (\alpha_2 + 2\alpha_4)x + (2\alpha_3 + \alpha_4)x^2 + \alpha_4 x^3, $$

gives $\alpha_4 = 0$, $\alpha_3 = 1$, $\alpha_2 = 0$, and $\alpha_1 = 5$, so

$$ \mathbf{a} = 5(1) + 0(x) + 1(2x^2) + 0(x^3 + x^2 + 2x + 1), \qquad [\mathbf{a}]_{B_2} = \begin{bmatrix} 5 \\ 0 \\ 1 \\ 0 \end{bmatrix}. $$

The slide prints the same two coordinate vectors.
