---
id: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum: Dependensi Linier, Himpunan Perentang, Basis dan Dimensi (Materi Ajar 5_2, Jan 2023)"
paper_slug: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1"
question_number: 5
question_label: "Latihan 4: Basis ruang vektor"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/17_Materi Ajar 5_2 RVU Dependensi Januari 2023 (1).pdf (pp. 22-23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide exercise from the Ruang Vektor Umum (Materi Ajar 5_2) deck; page 23 is the slide's own answer key."
  - "The answer key lists S2 = {(0,0,1),(1,1,0),(1,1,1)} as a basis of R^3, but S2 is linearly dependent since (0,0,1) = (1,1,1) - (1,1,0). The solution quotes the key and gives a corrected set in a Verification Note."
---

## Problem

Latihan 4: Basis ruang vektor

- Berikan contoh tiga basis berbeda dari $\mathbb{R}^2$
- Berikan contoh lima basis berbeda dari $\mathbb{R}^3$
- Berikan basis $P^3$, $M^{2 \times 3}$
- Tentukan dimensi $P^n$, $M^{m \times n}$, $\mathbb{R}^n$

## Hint

A basis is a linearly independent spanning set. For $\mathbb{R}^n$ any $n$ independent vectors work, and the dimension is the number of vectors in a basis.

## Solution

The slide's answer key (page 23) gives examples and the dimension formulas:

- Three bases of $\mathbb{R}^2$: $T_1 = \{(0,1),(1,0)\}$, $T_2 = \{(2,0),(1,1)\}$, $T_3 = \{(5,1),(8,0)\}$.
- Five sets in $\mathbb{R}^3$: $S_1 = \{(0,1,0),(1,0,0),(0,0,1)\}$, $S_2 = \{(0,0,1),(1,1,0),(1,1,1)\}$, $S_3 = \{(0,5,0),(5,0,0),(0,0,5)\}$, $S_4 = \{(0,1,0),(1,0,0),(1,1,1)\}$, $S_5 = \{(1,1,0),(1,0,1),(0,1,1)\}$.
- Bases of $P^3$: $R_1 = \{1, x, x^2, x^3\}$ and $R_2 = \{1, x, 2x^2, x^3 + x^2 + 2x + 1\}$.
- A basis of $M^{2 \times 3}$: the six matrices $E_{ij}$ with a $1$ in position $(i,j)$ and $0$ elsewhere.
- Dimensions: $\dim(\mathbb{R}^n) = n$, $\dim(P^n) = n+1$, $\dim(M^{m \times n}) = mn$.

Except for $S_2$, each listed set is a basis because it is independent and has as many vectors as the dimension of the space. In $\mathbb{R}^2$ the determinants of $T_1, T_2, T_3$ are $-1$, $2$, and $-8$, all nonzero. In $\mathbb{R}^3$ the sets $S_1$, $S_3$, $S_4$, $S_5$ each have three independent vectors. The elementary matrices $E_{ij}$ are independent and there are $2 \cdot 3 = 6$ of them. The standard basis $\{1, x, \dots, x^n\}$ of $P^n$ has $n+1$ vectors, and a basis of $M^{m \times n}$ has $mn$ matrices $E_{ij}$, which gives the three dimension formulas.

[Verification Note: $S_2$ is not a basis, since $(0,0,1) = (1,1,1) - (1,1,0)$. Replacing it by $S_2' = \{(0,0,1),(1,1,0),(1,0,1)\}$, whose determinant is $-1 \neq 0$, gives five genuine bases.]
