---
id: "dm2-postclass-quiz-07-q09"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 - Tipe B (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-07-b"
question_number: 3
question_label: "3B"
points: 18
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 2 April 2026) as 2025/2026 Even."
---

## Problem

Untuk soal nomor 1 sampai nomor 3, gunakan relasi $R$ dan $S$ yang direpresentasikan oleh matriks $M_R$ dan $M_S$ berikut ini:

$$M_R = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix} \qquad \text{dan} \qquad M_S = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 1 & 1 \\ 0 & 1 & 0 \end{pmatrix}$$

Tentukan matriks representasi dari penutup transitif relasi $R$.

## Hint

The transitive closure $R^+$ collects every pair joined by a directed path of positive length, which is exactly what repeated Boolean squaring (or Warshall's algorithm) computes.

## Solution

From $M_R$ the edges are $1\to2$, $1\to3$, $2\to1$, $2\to3$, $3\to1$, $3\to2$. The cycle

$$1 \to 2 \to 1$$

joins $1$ and $2$, and $3 \to 1$ joins $3$ to them, so every vertex is reachable from every other vertex:

- from $1$: $1\to2\to\ldots$ reaches $1,2,3$.
- from $2$: $2\to1\to\ldots$ reaches $1,2,3$.
- from $3$: $3\to1\to\ldots$ reaches $1,2,3$.

Hence $R^+$ is the universal relation and

$$M_R^+ = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}.$$

## Rubric Notes

Point weight printed in the source: 18 points.

Official solution, verbatim (math in KaTeX):

$$M_R^+ = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$$
