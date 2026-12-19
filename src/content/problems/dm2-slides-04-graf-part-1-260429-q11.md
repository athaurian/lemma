---
id: dm2-slides-04-graf-part-1-260429-q11
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - 04 Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1-260429
question_number: 11
question_label: Latihan
points: null
language: id
topics:
- graphs
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm2-slides-04-graf-part-1-260429-q11.py
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf (Part 1) 260429.pdf (p. 40)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide exercise without a printed answer. The deck prints no academic year, term, or point weights.
- E spells Makassar as Makasar while V spells it Makassar, so both are treated as the same vertex.
duplicate_of: dm2-slides-04-graf-part-1-q11
also_appeared_in:
- dm2-slides-04-graf-part-1-q11
---

## Problem

Diberikan himpunan verteks $V$ dan edge $E$ berikut

- $V = \{$ Jakarta, Surabaya, Balikpapan, Makassar, Jayapura $\}$
- $E = \{$ (Jakarta, Balikpapan), (Jakarta, Surabaya), (Surabaya, Balikpapan), (Surabaya, Makasar), (Makassar, Jayapura) $\}$

Bagaimana representasi matriks kehadirannya jika $(V,E)$ dilihat sebagai:

- graf tidak berarah
- graf berarah

## Hint

Order the rows by $V$ and the columns by the edges of $E$ as printed. For the undirected reading put 1 at both endpoints, and for the directed reading put 1 at the initial vertex and $-1$ at the terminal vertex.

## Solution

Rows follow the order of $V$ and columns $e_1$ to $e_5$ follow the order of $E$. The edge list spells Makassar as Makasar, so both spellings are treated as the same vertex.

As an undirected graph each column has 1 at the two endpoints of its edge:

$$U = \begin{bmatrix} 1 & 1 & 0 & 0 & 0 \\ 0 & 1 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 & 1 \end{bmatrix}$$

As a directed graph, following the deck's definition for the directed incidence matrix, the initial vertex of each edge gets 1 and the terminal vertex gets $-1$:

$$D = \begin{bmatrix} 1 & 1 & 0 & 0 & 0 \\ 0 & -1 & 1 & 1 & 0 \\ -1 & 0 & -1 & 0 & 0 \\ 0 & 0 & 0 & -1 & 1 \\ 0 & 0 & 0 & 0 & -1 \end{bmatrix}$$

In $U$ every column has two 1s, while in $D$ every column has one 1 and one $-1$.