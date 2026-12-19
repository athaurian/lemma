---
id: "dm2-slides-04-graf-part-3-20221206-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 3)"
paper_slug: "dm2-slides-04-graf-part-3-20221206"
question_number: 2
question_label: "Latihan"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-3-20221206-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf (Part 3) 20221206.pdf (p. 9)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide stacks two graph pairs without printed labels; both are solved in this entry."
  - "Lecture slide exercise without a printed answer. The answers are derived here and checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Tentukan apakah pasangan-pasangan graf berikut bersifat isomorfik.

![Pasangan pertama: graf dengan simpul a, b, c, d dan graf dengan simpul 1, 2, 3, 4](/diagrams/dm2-slides-04-graf-part-3-20221206-q02-fig1.svg)

![Pasangan kedua: dua graf dengan delapan simpul](/diagrams/dm2-slides-04-graf-part-3-20221206-q02-fig2.svg)

## Hint

For each pair compare the number of vertices, the number of edges, and the degree sequence. When those agree, either exhibit a bijection that preserves adjacency or find an invariant that separates the two graphs.

## Solution

**Pasangan pertama.** Each graph has $4$ vertices, $4$ edges, and every vertex has degree $2$, so each is a cycle $C_4$. The bijection $a \mapsto 1$, $b \mapsto 2$, $c \mapsto 4$, $d \mapsto 3$ preserves adjacency: $ab \mapsto 12$, $bc \mapsto 24$, $cd \mapsto 43$, $da \mapsto 31$. Hence the pair is isomorphic.

**Pasangan kedua.** Both graphs have $8$ vertices and $10$ edges, and both have four vertices of degree $3$ and four of degree $2$, so the degree sequence does not decide the question. Count the edges whose two endpoints both have degree $2$: the left graph has none, while in the right graph $t-u$ and $x-y$ are such edges, so two. Since an isomorphism preserves degrees, this count is preserved as well, and it differs. Hence the pair is not isomorphic.
