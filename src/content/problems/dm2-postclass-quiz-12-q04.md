---
id: "dm2-postclass-quiz-12-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 12 - Tipe A (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-12-a"
question_number: 2
question_label: "2A"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ12/Solusi REG-PCQ-12.pdf (pp. 1-2)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ12/Solusi REG-PCQ-12.pdf (pp. 1-2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it restates the problem. The Problem section recovers that statement."
  - "Tipe A, B and C are printed together on one sheet, so each variant is filed as its own problem (paper slugs -a, -b, -c)."
  - "Academic year and term inferred from the printed date (Kamis, 21 Mei 2026) as 2025/2026 Even."
---

## Problem

Diberikan $G = (\{a, b, c, d, e\}, \{(a, b), (a, c), (b, c), (b, d), (c, e)\})$ dan $H = (\{1, 2, 3, 4, 5\}, \{(1, 2), (1, 3), (2, 3), (2, 4), (3, 5)\})$. Tunjukkan bahwa $G$ dan $H$ isomorfik.

## Hint

An isomorphism is a bijection on the vertices that preserves adjacency. Compare the vertex and edge counts and the degree sequences first, then exhibit a bijection and check that every edge of $G$ maps to an edge of $H$.

## Solution

Both graphs have 5 vertices and 5 edges, and their degree sequences agree:

- degrees in $G$: $2, 3, 3, 1, 1$
- degrees in $H$: $2, 3, 3, 1, 1$

Define the bijection

$$f(a) = 1, \quad f(b) = 2, \quad f(c) = 3, \quad f(d) = 4, \quad f(e) = 5.$$

Every edge of $G$ maps to an edge of $H$:

$$
\begin{aligned}
(a, b) &\mapsto (1, 2) \\
(a, c) &\mapsto (1, 3) \\
(b, c) &\mapsto (2, 3) \\
(b, d) &\mapsto (2, 4) \\
(c, e) &\mapsto (3, 5)
\end{aligned}
$$

All five images are edges of $H$. Since $f$ is a bijection and $G$ and $H$ both have exactly 5 edges, the five distinct images exhaust the edge set of $H$, so $f$ preserves adjacency in both directions. Hence $G \cong H$.

## Rubric Notes

Official solution, verbatim (math in KaTeX).

**Langkah 1: Perbandingan Jumlah Verteks dan Edge**

$G$ dan $H$ memiliki jumlah verteks (5) dan edge (5) yang sama.

**Langkah 2: Perbandingan Derajat Verteks**

Derajat verteks $a, b, c, d, e$ di $G = 2, 3, 3, 1, 1$

Derajat verteks $1, 2, 3, 4, 5$ di $H = 2, 3, 3, 1, 1$

Dengan demikian, $G$ dan $H$ memiliki derajat verteks yang sepadan.

**Langkah 3: Fungsi Verteks**

$f(a) = 1, f(b) = 2, f(c) = 3, f(d) = 4, f(e) = 5$

Dengan demikian, semua verteks di $G$ punya pemetaan di $H$.

**Langkah 4: Pemetaan Edge**

- $(a, b) \longrightarrow (f(a), f(b)) \longrightarrow (1, 2) \longrightarrow$ ada di $H$
- $(a, c) \longrightarrow (f(a), f(c)) \longrightarrow (1, 3) \longrightarrow$ ada di $H$
- $(b, c) \longrightarrow (f(b), f(c)) \longrightarrow (2, 3) \longrightarrow$ ada di $H$
- $(b, d) \longrightarrow (f(b), f(d)) \longrightarrow (2, 4) \longrightarrow$ ada di $H$
- $(c, e) \longrightarrow (f(c), f(e)) \longrightarrow (3, 5) \longrightarrow$ ada di $H$

Dengan demikian, pemetaan edge terpenuhi.

**Kesimpulan:**

Karena semua syarat terpenuhi, maka terbukti bahwa $G$ dan $H$ isomorfik.

Re-checked with Python: $|V| = 5$, $|E| = 5$, the degree multisets are equal, $f$ is a bijection and every edge of $G$ maps to an edge of $H$.
