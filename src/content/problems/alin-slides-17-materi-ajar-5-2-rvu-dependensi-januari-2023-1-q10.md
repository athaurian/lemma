---
id: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum: Dependensi Linier, Himpunan Perentang, Basis dan Dimensi (Materi Ajar 5_2, Jan 2023)"
paper_slug: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1"
question_number: 10
question_label: "Contoh 19 no. 1"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/17_Materi Ajar 5_2 RVU Dependensi Januari 2023 (1).pdf (pp. 32-33)"
rubric_files: []
references:
  - kind: theorem
    label: "Teorema 5.4 (Plus-Minus)"
    source: "npc-guide/semester-2/Alin/alin drive kak sean/PPT/17_Materi Ajar 5_2 RVU Dependensi Januari 2023 (1).pdf"
    page: 32
    excerpt: 'Diberikan $S$ himpunan tidak kosong terdiri dari vektor-vektor di ruang vektor $V$. (a) Jika $S$ adalah himpunan yang bebas linier, dan $\mathbf{v}$ adalah vektor di $V$ yang diluar span$(S)$, maka himpunan $S \cup \{\mathbf{v}\}$ yang merupakan hasil menambahkan $\mathbf{v}$ ke dalam $S$ tetap bebas linier.'
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the Ruang Vektor Umum (Materi Ajar 5_2) deck; page 33 prints the answer."
---

## Problem

Tentukan basis di $\mathbb{R}^3$, jika diberikan $\mathbf{v}_1 = (0, 0, 1)$ dan $\mathbf{v}_2 = (2, 0, 1)$.

## Hint

Describe the span of the two given vectors first, then pick a vector outside that span. Adding a vector outside a span keeps the set independent.

## Solution

Every combination of the two vectors has the form

$$ c_1(0,0,1) + c_2(2,0,1) = (2c_2, 0, c_1 + c_2), $$

so $\operatorname{Span}(\{\mathbf{v}_1, \mathbf{v}_2\}) = \{(a, 0, b) \mid a, b \in \mathbb{R}\}$, the $xz$-plane. Conversely every $(a, 0, b)$ is reached with $c_2 = a/2$ and $c_1 = b - a/2$.

Choose a vector outside this plane, for example $\mathbf{v}_3 = (1, 1, 1)$, whose second coordinate is $1 \neq 0$. Then $\mathbf{v}_3$ is not a linear combination of $\mathbf{v}_1$ and $\mathbf{v}_2$, so $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is linearly independent by Teorema 5.4(a). Equivalently, the matrix with these vectors as columns has determinant $2 \neq 0$. Three independent vectors in $\mathbb{R}^3$ span $\mathbb{R}^3$, so the set is a basis. The slide's answer follows the same two steps and uses the same $\mathbf{v}_3 = (1, 1, 1)$.
