---
id: "dm2-postclass-quiz-08-q08"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 08 - Tipe Q (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-08-q"
question_number: 4
question_label: "4Q"
points: 10
language: "id"
topics:
  - "relations"
difficulty: 1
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
---

## Problem

Diberikan sebuah partisi $P = \{\{b, e, f, j\}, \{a, d, i\}, \{c, g, h\}\}$. Berapakah banyaknya pasangan terurut yang terbentuk dari relasi ekivalen berdasarkan partisi tersebut? Jelaskan jawaban Anda.

## Hint

In the equivalence relation induced by a partition, two elements are related exactly when they lie in the same block, so a block of size $n$ contributes $n^2$ ordered pairs.

## Solution

For a block $B$ of size $n$, every ordered pair $(a,b)$ with $a,b \in B$ belongs to the equivalence relation, giving $n \cdot n = n^2$ pairs. The blocks have sizes $4$, $3$ and $3$, so the total is

$$4^2 + 3^2 + 3^2 = 16 + 9 + 9 = 34.$$

## Rubric Notes

Official solution, verbatim:

Untuk setiap partisi dengan $n$ elemen, maka akan terbentuk $n^2$ pasangan terurut (tuple). Dengan demikian dari partisi yang diberikan akan terbentuk sebuah relasi ekivalen dengan $4^{2} + 3^{2} + 3^{2} = 16 + 9 + 9 = 34$ pasangan terurut.