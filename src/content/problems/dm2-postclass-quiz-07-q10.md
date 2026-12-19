---
id: "dm2-postclass-quiz-07-q10"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 - Tipe B (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-07-b"
question_number: 4
question_label: "4B"
points: 13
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
---

## Problem

Berikan contoh relasi pada $B = \{d, e, f\}$ beranggotakan 3 elemen yang bersifat transitif dan antisimetri. Jelaskan jawaban Anda.

## Hint

A short chain $d \to e \to f$ together with its shortcut $d \to f$ is transitive, and having no reverse edges makes it antisymmetric.

## Solution

One example is

$$E = \{(d,e),\ (e,f),\ (d,f)\} \subseteq B \times B.$$

- Transitive: the only chain of two edges is $(d,e)$ followed by $(e,f)$, and its composite $(d,f)$ is in $E$.
- Antisymmetric: if $(x,y) \in E$ with $x \neq y$, then $(y,x) \notin E$. The reverse pairs $(e,d)$, $(f,e)$ and $(f,d)$ are all absent.

Another valid example is the identity relation $E' = \{(d,d), (e,e), (f,f)\}$: it is transitive because every composite of two edges is again in $E'$, and it is antisymmetric because the only pairs present are $(x,x)$.

## Rubric Notes

Point weight printed in the source: 13 points.

Official solution, verbatim (math in KaTeX):

- $\{(d,e), (e,f), (d,f)\}$ => transitif karena $(d, e) \wedge (e,f) \Rightarrow (d,f)$, antisimetri karena tidak ada $(e,d)$, $(f,e)$, maupun $(f,d)$
- $\{(d,d), (e, e), (f,f)\}$ => transitif karena tidak ada yg perlu ditransitifkan, antisimetri karena hanya ada relasi identitas
