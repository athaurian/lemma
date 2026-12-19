---
id: "dm2-preclass-quiz-11-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 11 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-11"
question_number: 4
question_label: "4"
points: 13
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 11_ Attempt review.pdf (pp. 10-12)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 4 correct (13.00/13.00, overall grade 100.00/100.00)."
  - "The directed graph is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-11-q04-fig1.tex) and compared against a 600 DPI source crop."
  - "The filled-in dropdowns belong to the recorded attempt. They are left out of the statement and recorded in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Perhatikan graf berarah $G$ berikut:

![Directed graph G on vertices a, b, c, d, e](/diagrams/dm2-preclass-quiz-11-q04-fig1.svg)

Tentukan apakah graf berarah $G$ terhubung (weakly connected) dengan melengkapi teks berikut:

Jika arah sisinya diabaikan, maka:

- $\square$ lintasan dari $a$ ke $b$.
- $\square$ lintasan dari $a$ ke $c$.
- $\square$ lintasan dari $a$ ke $d$.
- $\square$ lintasan dari $a$ ke $e$.
- $\square$ lintasan dari $b$ ke $c$.
- $\square$ lintasan dari $b$ ke $d$.
- $\square$ lintasan dari $b$ ke $e$.
- $\square$ lintasan dari $c$ ke $d$.
- $\square$ lintasan dari $c$ ke $e$.
- $\square$ lintasan dari $d$ ke $e$.

Maka, dapat disimpulkan bahwa graf berarah $G$ $\square$ karena $\square$ lintasan antara setiap pasang verteks pada $G$ jika arah sisinya diabaikan.

Tentukan apakah graf berarah $G$ terhubung kuat (strongly connected) dengan melengkapi teks berikut:

| $u$ | $v$ | Lintasan dari $u$ ke $v$ |
| --- | --- | --- |
| $a$ | $b$ | $\square$ |
| $a$ | $c$ | $\square$ |
| $a$ | $d$ | $\square$ |
| $a$ | $e$ | $\square$ |
| $b$ | $c$ | $\square$ |
| $b$ | $d$ | $\square$ |
| $b$ | $e$ | $\square$ |
| $c$ | $d$ | $\square$ |
| $c$ | $e$ | $\square$ |
| $d$ | $e$ | $\square$ |
| $b$ | $a$ | $\square$ |
| $c$ | $a$ | $\square$ |
| $d$ | $a$ | $\square$ |
| $e$ | $a$ | $\square$ |
| $c$ | $b$ | $\square$ |
| $d$ | $b$ | $\square$ |
| $e$ | $b$ | $\square$ |
| $d$ | $c$ | $\square$ |
| $e$ | $c$ | $\square$ |
| $e$ | $d$ | $\square$ |

Maka, dapat disimpulkan bahwa graf berarah $G$ $\square$ karena $\square$ pasangan verteks $u$ dan $v$ pada $G$ (yang) $\square$ lintasan dari $u$ ke $v$.

## Hint

Ignore the arrowheads to test weak connectivity, since every pair only needs a path in the underlying undirected graph. For strong connectivity, check which vertices can be reached from each vertex following the arrows.

## Solution

The directed edges are $b \to a$, $a \to e$, $a \to d$, $e \to d$, $e \to b$, $d \to b$, $b \to c$ and $d \to c$.

Weak connectivity. Ignoring directions, the underlying graph is connected, so a path exists between every pair of vertices. All ten pairs are therefore "Terdapat", and the conclusion is that $G$ is weakly connected because a path exists between every pair of vertices.

Strong connectivity. Vertex $c$ has no outgoing edge, so no path starts at $c$ for any target other than $c$ itself. The four pairs $c \to a$, $c \to b$, $c \to d$ and $c \to e$ are "Tidak terdapat". Every other ordered pair has a directed path, for example $a \to d \to b \to a$ closes a cycle through $a$, $b$ and $d$, $a \to e$ reaches $e$, and $e \to d \to c$ reaches $c$. Since at least one pair lacks a path, $G$ is not strongly connected.

## Rubric Notes

Point weight printed in the source: Question 4, Mark 13.00 out of 13.00 (Correct).

Official correct answers (verbatim from the review):

- Weak connectivity, all ten pairs: Terdapat.
- "graf berarah $G$ terhubung karena terdapat lintasan antara setiap pasang verteks".
- Strong connectivity: Terdapat for every listed pair except $c \to d$, $c \to e$, $c \to a$ and $c \to b$, which are Tidak terdapat.
- "graf berarah $G$ tidak terhubung kuat karena ada pasangan verteks $u$ dan $v$ pada $G$ (yang) tidak memiliki lintasan dari $u$ ke $v$".
