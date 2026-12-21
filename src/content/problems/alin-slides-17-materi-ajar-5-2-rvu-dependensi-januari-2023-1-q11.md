---
id: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum: Dependensi Linier, Himpunan Perentang, Basis dan Dimensi (Materi Ajar 5_2, Jan 2023)"
paper_slug: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1"
question_number: 11
question_label: "Contoh 19 no. 2"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/17_Materi Ajar 5_2 RVU Dependensi Januari 2023 (1).pdf (pp. 32, 34, 36)"
rubric_files: []
references:
  - kind: theorem
    label: "Teorema 5.4 (Plus-Minus)"
    source: "npc-guide/semester-2/Alin/alin drive kak sean/PPT/17_Materi Ajar 5_2 RVU Dependensi Januari 2023 (1).pdf"
    page: 32
    excerpt: '(b) Jika $\mathbf{v}$ adalah vektor di $S$ yang bisa dinyatakan sebagai kombinasi linier vektor-vektor lain di $S$, dan jika $S - \{\mathbf{v}\}$ merupakan himpunan yang diperoleh dari mengeluarkan $\mathbf{v}$ dari $S$, maka $S$ dan $S - \{\mathbf{v}\}$ merentang ruang yang sama, yaitu: $\operatorname{Span}(S) = \operatorname{Span}(S - \{\mathbf{v}\})$.'
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the Ruang Vektor Umum (Materi Ajar 5_2) deck; pages 34 and 36 print the answer."
  - "Page 32 prints v2 = (1,1,1), while the repeated statement and the worked solution on pages 34 and 36 use v2 = (1,1,0). The problem uses (1,1,0), the version the deck solves."
---

## Problem

Tentukan basis di $\mathbb{R}^3$, jika diberikan $\mathbf{v}_1 = (0, 0, 1)$, $\mathbf{v}_2 = (1, 1, 0)$, $\mathbf{v}_3 = (0, 1, 0)$, dan $\mathbf{v}_4 = (-2, 1, 0)$.

## Hint

Solve $k_1\mathbf{v}_1 + k_2\mathbf{v}_2 + k_3\mathbf{v}_3 + k_4\mathbf{v}_4 = \mathbf{0}$. A nonzero solution means the set is dependent, and a dependent vector can be removed without changing the span.

## Solution

The dependence equation $[v_1\ v_2\ v_3\ v_4]\mathbf{k} = \mathbf{0}$ is

$$ \begin{bmatrix} 0 & 1 & 0 & -2 \\ 0 & 1 & 1 & 1 \\ 1 & 0 & 0 & 0 \end{bmatrix} \begin{bmatrix} k_1 \\ k_2 \\ k_3 \\ k_4 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}. $$

Row reduction gives the echelon form the slide prints,

$$ \operatorname{ebt}(A) = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & -2 \\ 0 & 0 & 1 & 3 \end{bmatrix}, $$

so $k_1 = 0$, $k_2 = 2k_4$, and $k_3 = -3k_4$. The general solution is $(0, 2, -3, 1)t$ with $t \in \mathbb{R}$, and in particular $2\mathbf{v}_2 - 3\mathbf{v}_3 + \mathbf{v}_4 = \mathbf{0}$. The set is dependent. By Teorema 5.4(b), removing $\mathbf{v}_4$ does not change the span. The remaining set is independent, since

$$ \det \begin{bmatrix} 0 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 0 \end{bmatrix} = 1 \neq 0, $$

and three independent vectors span $\mathbb{R}^3$. Hence $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is a basis of $\mathbb{R}^3$, the same basis the slide's solution keeps after dropping $\mathbf{v}_4$.
