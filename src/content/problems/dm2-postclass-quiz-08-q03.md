---
id: "dm2-postclass-quiz-08-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 08 - Tipe P (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-08-p"
question_number: 3
question_label: "3P"
points: 25
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ8/Solusi PCQ-08.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ8/Solusi PCQ-08.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 16 April 2026) as 2025/2026 Even."
  - "Sub-part weights printed in the source: a. 16, b. 9."
---

## Problem

Diberikan sebuah relasi $R = \{(1,1), (1,2), (2,2), (2,6), (3,3), (4,5), (5,4), (6,2)\}$ pada himpunan $A = \{1,2,3,4,5,6\}$.

a. [16] Misalkan $T$ adalah superset terkecil dari $R$ sehingga $T$ merupakan relasi ekivalen, tentukan anggota $T$.

b. [9] Tentukan kelas ekivalen dari $T$ beserta anggotanya.

## Hint

The smallest equivalence relation containing $R$ treats every connected component of $R$ as one block and fills each block with all ordered pairs of its elements.

## Solution

**a.** Follow the chain of pairs: $1 \to 2$, $2 \to 6$ and $6 \to 2$ link $\{1,2,6\}$, while $4 \leftrightarrow 5$ link $\{4,5\}$, and $3$ only has $(3,3)$. For $T$ to be an equivalence relation each block must be a full Cartesian square, so

$$T = \{1,2,6\} \times \{1,2,6\} \cup \{4,5\} \times \{4,5\} \cup \{(3,3)\},$$

that is,

$$T = \{(1,1), (1,2), (1,6), (2,1), (2,2), (2,6), (3,3), (4,4), (4,5), (5,4), (5,5), (6,1), (6,2), (6,6)\},$$

which has $9 + 4 + 1 = 14$ pairs.

**b.** The equivalence classes are

$$[1] = [2] = [6] = \{1,2,6\}, \qquad [4] = [5] = \{4,5\}, \qquad [3] = \{3\}.$$

## Rubric Notes

Official solution, verbatim:

**a.** $T = \{(1,1), (1,2), (2,2), (2,6), (3,3), (4,5), (5,4), (6,2)\} \cup \{(1,6), (2,1), (4,4), (5,5), (6,1), (6,6)\}$

**b.** $[1] = [2] = [6] = \{1,2,6\}$, $[4] = [5] = \{4,5\}$, $[3] = \{3\}$