---
id: dm2-slides-04-graf-part-1-q11
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1
question_number: 11
question_label: Latihan
points: null
language: id
topics:
- graphs
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm2-slides-04-graf-part-1-q11.py
source_files:
- previous-years/ik-22/semester-2/Matematika Diskrit 2/04 - Graf (Part 1).pdf (p. 40)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide exercise without a printed answer. The deck prints no academic year, term, or point weights.
- E spells Makassar as Makasar while V spells it Makassar.
duplicate_of: null
also_appeared_in:
- dm2-slides-04-graf-part-1-260429-q11
---

## Problem

Diberikan himpunan verteks $V$ dan edge $E$ berikut

- $V = \{$ Jakarta, Surabaya, Balikpapan, Makassar, Jayapura $\}$
- $E = \{$ (Jakarta, Balikpapan), (Jakarta, Surabaya), (Surabaya, Balikpapan), (Surabaya, Makasar), (Makassar, Jayapura) $\}$

Bagaimana representasi matriks kehadirannya jika $(V,E)$ dilihat sebagai:

- graf tidak berarah
- graf berarah

## Hint

Order the rows by $V$ and the columns by the edges of $E$ in the order given. For the directed version mark the initial vertex with 1 and the terminal vertex with -1.

## Solution

Rows are in the order $V$ is printed and columns $e_1$ to $e_5$ are in the order $E$ is printed.

As an undirected graph, each column has 1 at the two endpoints of its edge:

$$U = \begin{bmatrix} 1 & 1 & 0 & 0 & 0 \\ 0 & 1 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 & 1 \end{bmatrix}$$

As a directed graph, following the convention from the incidence-matrix definition, the initial vertex of each edge gets 1 and the terminal vertex gets -1:

$$D = \begin{bmatrix} 1 & 1 & 0 & 0 & 0 \\ 0 & -1 & 1 & 1 & 0 \\ -1 & 0 & -1 & 0 & 0 \\ 0 & 0 & 0 & -1 & 1 \\ 0 & 0 & 0 & 0 & -1 \end{bmatrix}$$

In $U$ every column has two 1s, while in $D$ every column has one 1 and one -1.