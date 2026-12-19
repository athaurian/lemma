---
id: "dm2-preclass-quiz-11-q07"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 11 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-11"
question_number: 7
question_label: "7"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 11_ Attempt review.pdf (pp. 17-18)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 7 correct (15.00/15.00, overall grade 100.00/100.00). Each item prints Mark 1.00 out of 1.00."
  - "The undirected graph is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-11-q07-fig1.tex) and compared against a 600 DPI source crop."
  - "The per-option checkbox marks belong to the recorded attempt and were left out of the statement."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Perhatikan graf berikut.

![Undirected graph on vertices A, B, C, D, E, F, G, H with a loop at G](/diagrams/dm2-preclass-quiz-11-q07-fig1.svg)

Cut vertex adalah vertex tunggal yang jika dihilangkan dari graf maka akan menyebabkan graf tersebut menjadi tidak terhubung.

Pilih semua cut vertex yang ada pada graf di atas.

| Pilihan cut vertex | | |
| --- | --- | --- |
| $A$ | $B$ | $C$ |
| $D$ | $E$ | $F$ |
| $G$ | $H$ | Tidak ada cut vertex |

Dengan definisi yang sama, cut edge adalah edge tunggal yang jika dihilangkan dari graf maka akan menyebabkan graf tersebut menjadi tidak terhubung.

Pilih semua cut edge yang ada pada graf di atas.

| Pilihan cut edge | | |
| --- | --- | --- |
| $(A,B)$ | $(A,D)$ | $(A,H)$ |
| $(B,C)$ | $(B,D)$ | $(C,D)$ |
| $(E,F)$ | $(F,G)$ | $(F,H)$ |
| $(G,H)$ | Tidak ada cut edge | |

## Hint

A vertex is a cut vertex when removing it splits the graph into more pieces. A vertex of degree 1 is never one, while a bridge is an edge that is the only connection between two parts. Edges that lie on a cycle are never bridges.

## Solution

From the figure, $B$, $C$ and $D$ form a triangle. Its edges are $BC$, $CD$ and $BD$, and $B$ and $D$ also join $A$ through $AB$ and $AD$. Vertex $A$ hangs from $H$ by $AH$, and the triangle $HG$, $HF$, $GF$ sits below $H$. The leaf $E$ attaches by $FE$, and $G$ carries a loop.

Cut vertices. Removing $A$ separates $\{B, C, D\}$ from the rest. Removing $H$ separates $\{A, B, C, D\}$ from $\{E, F, G\}$. Removing $F$ isolates $E$, and $A$, $F$, $H$ are therefore cut vertices.

- $B$, $C$ and $D$ are not cut vertices: after removing any one of them the triangle $B$, $C$, $D$ stays connected with $A$.
- $G$ is not a cut vertex: after removing it, $H$ and $F$ are still joined by $HF$.
- $E$ has degree $1$, so removing it never disconnects the graph.

Cut edges. The edge $AH$ is the only link between $\{A, B, C, D\}$ and the rest, and $EF$ is the only edge at the leaf $E$. So the cut edges are $(A,H)$ and $(E,F)$. Every other edge lies on a cycle: $BC$, $CD$ and $BD$ form a triangle, $AB$, $AD$ and $BD$ form another, and $HG$, $GF$ and $HF$ form a third.

## Rubric Notes

Point weight printed in the source: Question 7, Mark 15.00 out of 15.00 (Correct). Each item prints Mark 1.00 out of 1.00.

Official correct answers (verbatim from the review):

- Cut vertex: $A$, $F$, $H$.
- Cut edge: $(A,H)$, $(E,F)$.
