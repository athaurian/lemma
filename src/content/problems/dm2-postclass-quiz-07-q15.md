---
id: "dm2-postclass-quiz-07-q15"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 - Tipe C (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-07-c"
question_number: 3
question_label: "3C"
points: 18
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 2 April 2026) as 2025/2026 Even."
---

## Problem

Untuk soal nomor 1 sampai nomor 3, gunakan relasi $R$ dan $S$ yang direpresentasikan oleh matriks $M_R$ dan $M_S$ berikut ini:

$$M_R = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix} \qquad \text{dan} \qquad M_S = \begin{pmatrix} 0 & 0 & 1 \\ 1 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$$

Tentukan matriks representasi dari penutup transitif relasi $R$.

## Hint

The transitive closure $R^+$ collects every pair joined by a directed path of positive length, which is exactly what repeated Boolean squaring (or Warshall's algorithm) computes.

## Solution

From $M_R$ the edges are $1\to1$, $1\to3$, $2\to1$, $2\to2$, $3\to2$, $3\to3$. The cycle

$$1 \to 3 \to 2 \to 1$$

visits all three vertices, so every vertex is reachable from every other vertex, and each vertex reaches itself along the cycle. Hence $R^+$ is the universal relation and

$$M_R^+ = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}.$$

## Rubric Notes

Point weight printed in the source: 18 points.

Official solution, verbatim (math in KaTeX):

$$M_R^+ = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$$
