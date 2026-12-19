---
id: "dm2-postclass-quiz-07-q18"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 - Tipe C (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-07-c"
question_number: 6
question_label: "6C"
points: 12
language: "id"
topics:
  - "relations"
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 6)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 6)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 2 April 2026) as 2025/2026 Even."
---

## Problem

Diberikan $C = \{s, t, u\}$ Berapa banyak relasi refleksif berbeda yang dapat dibuat pada himpunan $C$ yang mengandung $(s, t)$? Jelaskan jawaban Anda.

## Hint

Reflexivity fixes the three diagonal entries and $(s,t)$ fixes one off-diagonal entry. Count the remaining entries of the $3 \times 3$ matrix.

## Solution

Represent a relation on $C$ by a $3 \times 3$ matrix of entries in $\{0,1\}$. Reflexivity forces

$$(s,s), (t,t), (u,u) \in R,$$

and the condition $(s,t) \in R$ fixes $(1,2) = 1$. The total is $9$ entries, so

$$9 - 3 - 1 = 5$$

entries remain free. Each can be $0$ or $1$ independently. Hence the number of such relations is

$$2^{5} = 32.$$

The free entries are $(1,3), (2,1), (2,3), (3,1), (3,2)$ in the matrix

$$\begin{pmatrix} 1 & 1 & 0/1 \\ 0/1 & 1 & 0/1 \\ 0/1 & 0/1 & 1 \end{pmatrix}.$$

## Rubric Notes

Point weight printed in the source: 12 points.

Official solution, verbatim (math in KaTeX):

$$\begin{pmatrix} 1 & 1 & 0/1 \\ 0/1 & 1 & 0/1 \\ 0/1 & 0/1 & 1 \end{pmatrix} \qquad \text{total ada } 2^{5} \text{ cara}$$
