---
id: "dm2-postclass-quiz-08-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 08 - Tipe Q (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-08-q"
question_number: 1
question_label: "1Q"
points: 30
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ8/Solusi PCQ-08.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ8/Solusi PCQ-08.pdf (p. 3)"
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

Diberikan sebuah relasi $R = \{(x, y) \in A \times A \mid 2x + y < 7\}$, dengan $A = \{1,2,3,4,5\}$.

a. [15] Nyatakan $R$ ke dalam **representasi graf berarah**.

b. [15] Jika **penutup simetri transitif** dari $R$ adalah $s(R^{+})$, tuliskan anggota $s(R^{+})$.

## Hint

Enumerate the pairs $(x,y) \in A \times A$ satisfying $2x+y<7$. For part (b), the symmetric-transitive closure is the smallest relation containing $R$ that is both symmetric and transitive: take the symmetric closure, then its transitive closure.

## Solution

Check $2x+y<7$ for each first coordinate:

- $x=1$: since $y<5$, $y \in \{1,2,3,4\}$.
- $x=2$: $y<3$, so $y \in \{1,2\}$.
- $x=3$: $y<1$, impossible in $A$.
- $x=4$: $y<-1$, impossible in $A$.
- $x=5$: $y<-3$, impossible in $A$.

$$R = \{(1,1), (1,2), (1,3), (1,4), (2,1), (2,2)\}.$$

**a.** The directed graph has vertex set $A = \{1,2,3,4,5\}$ and arc set $R$. It has loops at $1$ and $2$. Arcs go from $1$ to $2$, $3$, and $4$. An arc from $2$ to $1$ is also present.

![Official directed graph of R on vertices 1 to 5](/diagrams/dm2-postclass-quiz-08-q05-fig1-fallback.png)

**b.** The symmetric closure of $R$ adds the reverse of every pair:

$$s(R) = \{(1,1), (1,2), (1,3), (1,4), (2,1), (2,2), (3,1), (4,1)\}.$$

Vertex $1$ is linked to $2$, $3$, and $4$. Vertex $2$ is linked to $1$. Every pair among $\{1,2,3,4\}$ is forced:

$$t(s(R)) = \{1,2,3,4\} \times \{1,2,3,4\} = \{(1,1), (1,2), (1,3), (1,4), (2,1), (2,2), (2,3), (2,4), (3,1), (3,2), (3,3), (3,4), (4,1), (4,2), (4,3), (4,4)\}.$$

Vertex $5$ is related to nothing, so it does not appear.

## Rubric Notes

Official solution for (a): the directed graph reproduced in the Solution above.

Official solution for (b), verbatim:

$$s(R^{+}) = R \cup \{(3,1), (4,1), (3,2), (3,3), (3,4), (4,2), (4,3), (4,4), (2,4), (2,3)\} = \{(1,1), (1,2), (1,3), (1,4), (2,1), (2,2), (2,3), (2,4), (3,1), (3,2), (3,3), (3,4), (4,1), (4,2), (4,3), (4,4)\}$$