---
id: "dm2-postclass-quiz-07-q16"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 - Tipe C (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-07-c"
question_number: 4
question_label: "4C"
points: 13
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

Berikan contoh relasi pada $C = \{s, t, u\}$ beranggotakan 3 elemen yang bersifat transitif dan irrefleksif. Jelaskan jawaban Anda.

## Hint

A short chain $s \to t \to u$ together with its shortcut $s \to u$ is transitive, and omitting every loop makes it irreflexive.

## Solution

One example is

$$E = \{(s,t),\ (t,u),\ (s,u)\} \subseteq C \times C.$$

- Transitive: the only chain of two edges is $(s,t)$ followed by $(t,u)$, and its composite $(s,u)$ is in $E$.
- Irreflexive: none of $(s,s)$, $(t,t)$, $(u,u)$ belongs to $E$.

## Rubric Notes

Point weight printed in the source: 13 points.

Official solution, verbatim (math in KaTeX):

- $\{(s,t), (t,u), (s,u)\}$ => transitif karena $(s, t) \wedge (t,u) \Rightarrow (s,u)$, irrefleksif karena tidak ada $(s,s)$, $(t,t)$, maupun $(u,u)$
- $\{(s,u), (u,t), (s,t)\}$ => transitif karena $(s, u) \wedge (u,t) \Rightarrow (s,t)$, irrefleksif karena tidak ada $(s,s)$, $(t,t)$, maupun $(u,u)$
