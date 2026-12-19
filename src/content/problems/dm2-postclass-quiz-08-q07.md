---
id: "dm2-postclass-quiz-08-q07"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 08 - Tipe Q (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-08-q"
question_number: 3
question_label: "3Q"
points: 25
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ8/Solusi PCQ-08.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ8/Solusi PCQ-08.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 16 April 2026) as 2025/2026 Even."
  - "Sub-part weights printed in the source: a. 16, b. 9."
  - "The source prints the tuple list of R (and of T) as (2,1)(2,2) without a separating comma; it is transcribed as printed."
---

## Problem

Diberikan sebuah relasi $R = \{(1,1), (2,1)(2,2), (4,4), (4,6), (6,3), (6,4), (6,6)\}$ pada himpunan $A = \{1,2,3,4,5,6\}$.

a. [16] Misalkan $T$ adalah superset terkecil dari $R$ sehingga $T$ merupakan relasi ekivalen, tentukan anggota $T$.

b. [9] Tentukan kelas ekivalen dari $T$ beserta anggotanya.

## Hint

The smallest equivalence relation containing $R$ treats every connected component of $R$ as one block and fills each block with all ordered pairs of its elements.

## Solution

**a.** Read $R$ as printed (the source omits the comma between $(2,1)$ and $(2,2)$). The link $2 \to 1$ connects $\{1,2\}$. The pairs $4 \to 6$, $6 \to 3$, $6 \to 4$ connect $\{3,4,6\}$. Vertex $5$ only has itself. For $T$ to be an equivalence relation each block must be a full Cartesian square, so

$$T = \{1,2\} \times \{1,2\} \cup \{3,4,6\} \times \{3,4,6\} \cup \{(5,5)\},$$

that is,

$$T = \{(1,1), (1,2), (2,1), (2,2), (3,3), (3,4), (3,6), (4,3), (4,4), (4,6), (5,5), (6,3), (6,4), (6,6)\},$$

which has $4 + 9 + 1 = 14$ pairs.

**b.** The equivalence classes are

$$[1] = [2] = \{1,2\}, \qquad [3] = [4] = [6] = \{3,4,6\}, \qquad [5] = \{5\}.$$

## Rubric Notes

Official solution, verbatim:

**a.** $T = \{(1,1), (2,1)(2,2), (4,4), (4,6), (6,3), (6,4), (6,6)\} \cup \{(1,2), (3,3), (3,4), (3,6), (4,3), (5,5)\}$

**b.** $[3] = [4] = [6] = \{3,4,6\}$, $[1] = [2] = \{1,2\}$, $[5] = \{5\}$