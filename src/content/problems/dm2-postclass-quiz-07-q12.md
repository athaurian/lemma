---
id: "dm2-postclass-quiz-07-q12"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 - Tipe B (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-07-b"
question_number: 6
question_label: "6B"
points: 12
language: "id"
topics:
  - "relations"
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 2 April 2026) as 2025/2026 Even."
  - "The source defines B = {d, e, f} but the question text says 'himpunan A'; it is transcribed verbatim."
---

## Problem

Diberikan $B = \{d, e, f\}$. Berapa banyak relasi irrefleksif berbeda yang dapat dibuat pada himpunan $A$ yang mengandung $(d, f)$ ? Jelaskan jawaban Anda.

## Hint

Irreflexivity forces the three diagonal entries to $0$ and $(d,f)$ fixes one off-diagonal entry. Count the remaining entries of the $3 \times 3$ matrix.

## Solution

Represent a relation on a three-element set by a $3 \times 3$ matrix of entries in $\{0,1\}$. Irreflexivity forces

$$(d,d), (e,e), (f,f) \notin R,$$

that is, all three diagonal entries are $0$, and the condition $(d,f) \in R$ fixes $(1,3) = 1$. The total is $9$ entries, so

$$9 - 3 - 1 = 5$$

entries remain free. Each can be $0$ or $1$ independently. Hence the number of such relations is

$$2^{5} = 32.$$

The free entries are $(1,2), (2,1), (2,3), (3,1), (3,2)$ in the matrix

$$\begin{pmatrix} 0 & 0/1 & 1 \\ 0/1 & 0 & 0/1 \\ 0/1 & 0/1 & 0 \end{pmatrix}.$$

## Rubric Notes

Point weight printed in the source: 12 points.

Official solution, verbatim (math in KaTeX):

$$\begin{pmatrix} 0 & 0/1 & 1 \\ 0/1 & 0 & 0/1 \\ 0/1 & 0/1 & 0 \end{pmatrix} \qquad \text{total ada } 2^{5} \text{ cara}$$
