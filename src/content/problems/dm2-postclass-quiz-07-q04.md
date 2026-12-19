---
id: "dm2-postclass-quiz-07-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 - Tipe A (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-07-a"
question_number: 4
question_label: "4A"
points: 13
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 2 April 2026) as 2025/2026 Even."
---

## Problem

Berikan contoh relasi pada $A = \{p, q, r\}$ yang beranggotakan 3 elemen, yang bersifat transitif tapi tidak simetri.

## Hint

Take a small chain $p \to q \to r$ together with its shortcut $p \to r$: the shortcut makes it transitive, and the absence of $q \to p$ breaks symmetry.

## Solution

One example is

$$E = \{(p,q),\ (q,r),\ (p,r)\} \subseteq A \times A.$$

- Transitive: the only chain of two edges is $(p,q)$ followed by $(q,r)$, and its composite $(p,r)$ is in $E$. No other pair of composable edges exists.
- Not symmetric: $(p,q) \in E$ but $(q,p) \notin E$.

Another valid example is $E' = \{(p,p), (p,q), (p,r)\}$: every composite of two edges is again in $E'$ (transitive), while $(p,q) \in E'$ but $(q,p) \notin E'$ (not symmetric).

## Rubric Notes

Point weight printed in the source: 13 points.

Official solution, verbatim (math in KaTeX):

- $\{(p,q), (q,r), (p,r)\}$ => transitif karena $(p, q) \wedge (q,r) \Rightarrow (p,r)$, tidak simetri karena tidak ada $(q,p)$ dst
- $\{(p,p), (p, q), (p,r)\}$ => transitif karena tidak ada yg perlu ditransitifkan, tidak simetri karena tidak ada $(q,p)$ dst
