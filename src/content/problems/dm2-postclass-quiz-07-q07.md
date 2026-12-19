---
id: "dm2-postclass-quiz-07-q07"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 - Tipe B (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-07-b"
question_number: 1
question_label: "1B"
points: 21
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
  - "The rubric forms M_RoS as the Boolean product M_S * M_R and marks the reverse product as salah. Sub-part weights printed in the source: a. 9, b. 12."
---

## Problem

Untuk soal nomor 1 sampai nomor 3, gunakan relasi $R$ dan $S$ yang direpresentasikan oleh matriks $M_R$ dan $M_S$ berikut ini:

$$M_R = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix} \qquad \text{dan} \qquad M_S = \begin{pmatrix} 0 & 1 & 0 \\ 1 & 1 & 1 \\ 0 & 1 & 0 \end{pmatrix}$$

Tuliskan matriks representasi untuk

a. $M_{R \oplus S}$

b. $M_{R \circ S}$

## Hint

The symbol $\oplus$ is the entrywise XOR (symmetric difference), and the composition is the Boolean matrix product, with $M_{R\circ S}$ formed as $M_S \odot M_R$ in the order used by the rubric.

## Solution

The matrix $M_{R\oplus S}$ is the entrywise XOR of $M_R$ and $M_S$:

$$(M_{R\oplus S})_{ij} = (M_R)_{ij} \oplus (M_S)_{ij}.$$

Entry by entry,

$$0\oplus0=0,\quad 1\oplus1=0,\quad 1\oplus0=1,\qquad 1\oplus1=0,\quad 0\oplus1=1,\quad 1\oplus1=0,\qquad 1\oplus0=1,\quad 1\oplus1=0,\quad 0\oplus0=0,$$

so

$$M_{R\oplus S} = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{pmatrix}.$$

For the composition, use the Boolean product

$$(M_S \odot M_R)_{ij} = \bigvee_{k=1}^{3} \left( (M_S)_{ik} \wedge (M_R)_{kj} \right).$$

The rows of $M_S$ are $(0,1,0)$, $(1,1,1)$, $(0,1,0)$, so the rows of $M_S \odot M_R$ are respectively row $2$ of $M_R$, the entrywise OR of all three rows of $M_R$, and row $2$ of $M_R$:

$$M_{R\circ S} = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}.$$

This is the order the rubric uses: $R\circ S$ applies $R$ first and $S$ second, so the product is $M_S \odot M_R$. The opposite product is

$$M_R \odot M_S = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 0 \\ 1 & 1 & 1 \end{pmatrix},$$

which the rubric explicitly marks as wrong.

## Rubric Notes

Point weight printed in the source: 21 points (a. 9, b. 12).

Official solution, verbatim (math in KaTeX):

- a. $M_{R\oplus S} = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{pmatrix}$
- b. $M_{R\circ S} = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 1 \\ 1 & 0 & 1 \end{pmatrix}$. Kalau terbalik mengalikan, akan didapat $\begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 0 \\ 1 & 1 & 1 \end{pmatrix}$ -> salah
