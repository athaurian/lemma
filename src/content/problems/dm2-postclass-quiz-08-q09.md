---
id: "dm2-postclass-quiz-08-q09"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 08 - Tipe R (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-08-r"
question_number: 1
question_label: "1R"
points: 30
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ8/Solusi PCQ-08.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ8/Solusi PCQ-08.pdf (p. 5)"
has_diagram: true
diagram_fallback: true
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 16 April 2026) as 2025/2026 Even."
  - "Sub-part weights printed in the source: a. 15, b. 15."
  - "The official directed-graph picture is embedded as a monochrome raster fallback extracted from the source PDF, because rendered images cannot be inspected here to verify a TikZ redraw."
  - "The rubric names the closure s(R+); the set it lists is the smallest symmetric and transitive superset of R, t(s(R))."
---

## Problem

Diberikan sebuah relasi $R = \{(x, y) \in A \times A \mid x + 2y \ge 12\}$, dengan $A = \{1,2,3,4,5\}$.

a. [15] Nyatakan $R$ ke dalam **representasi graf berarah**.

b. [15] Jika **penutup simetri transitif** dari $R$ adalah $s(R^{+})$, tuliskan anggota $s(R^{+})$.

## Hint

Enumerate the pairs $(x,y) \in A \times A$ satisfying $x+2y \ge 12$. For part (b), the symmetric-transitive closure is the smallest relation containing $R$ that is both symmetric and transitive: take the symmetric closure, then its transitive closure.

## Solution

Check $x+2y \ge 12$ for each second coordinate:

- $y=1$: $x \ge 10$, impossible in $A$.
- $y=2$: $x \ge 8$, impossible in $A$.
- $y=3$: $x \ge 6$, impossible in $A$.
- $y=4$: since $x \ge 4$, $x \in \{4,5\}$.
- $y=5$: $x \ge 2$, so $x \in \{2,3,4,5\}$.

$$R = \{(4,4), (5,4), (2,5), (3,5), (4,5), (5,5)\}.$$

**a.** The directed graph has vertex set $A = \{1,2,3,4,5\}$ and arc set $R$. It has loops at $4$ and $5$. Arcs go from $2$, $3$, and $4$ to $5$. An arc from $5$ to $4$ is also present.

![Official directed graph of R on vertices 1 to 5](/diagrams/dm2-postclass-quiz-08-q09-fig1-fallback.png)

**b.** The symmetric closure of $R$ adds the reverse of every pair:

$$s(R) = \{(2,5), (3,5), (4,4), (4,5), (5,2), (5,3), (5,4), (5,5)\}.$$

Since $2,3,4$ all point to $5$ and $5$ points to $2,3,4$, symmetry links $2,3,4,5$ together, and transitivity then forces every pair among them:

$$t(s(R)) = \{2,3,4,5\} \times \{2,3,4,5\} = \{(2,2), (2,3), (2,4), (2,5), (3,2), (3,3), (3,4), (3,5), (4,2), (4,3), (4,4), (4,5), (5,2), (5,3), (5,4), (5,5)\}.$$

Vertex $1$ is related to nothing, so it does not appear.

## Rubric Notes

Official solution for (a): the directed graph reproduced in the Solution above.

Official solution for (b), verbatim:

$$s(R^{+}) = R \cup \{(5,2), (5,3), (2,3), (2,4), (3,2), (3,4), (2,2), (3,3), (4,2), (4,3)\} = \{(2,2), (2,3), (2,4), (2,5), (3,2), (3,3), (3,4), (3,5), (4,2), (4,3), (4,4), (4,5), (5,2), (5,3), (5,4), (5,5)\}$$