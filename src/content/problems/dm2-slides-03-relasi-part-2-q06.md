---
id: "dm2-slides-03-relasi-part-2-q06"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi (Part 2)"
paper_slug: "dm2-slides-03-relasi-part-2"
question_number: 6
question_label: "Slide 13"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 2.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example with no printed answer. The deck prints no academic year, term, or point weights."
---

## Problem

$R$ adalah relasi pada himpunan semua binary string $Q$ sedemikian hingga $a\,R\,b$ jika dan hanya jika $a$ dan $b$ memiliki jumlah angka 1 yang sama,

$$Q = \{0, 1, 00, 01, \ldots, 11, 000, 001, \ldots, 111, \ldots\}.$$

$R = ?$ Apakah $R$ adalah relasi yang ekuivalen?

## Hint

Write $R$ as a set comprehension using a function that counts the 1s in a string. Equality of counts is reflexive, symmetric, and transitive.

## Solution

Let $\operatorname{ones}(a)$ be the number of 1s in the string $a$. The relation is

$$R = \{(a,b) \mid a, b \in Q,\ \operatorname{ones}(a) = \operatorname{ones}(b)\}.$$

Yes, $R$ is an equivalence relation:

- **Reflexive.** $\operatorname{ones}(a) = \operatorname{ones}(a)$ for every $a \in Q$.
- **Symmetric.** If $\operatorname{ones}(a) = \operatorname{ones}(b)$ then $\operatorname{ones}(b) = \operatorname{ones}(a)$.
- **Transitive.** If $\operatorname{ones}(a) = \operatorname{ones}(b)$ and $\operatorname{ones}(b) = \operatorname{ones}(c)$ then $\operatorname{ones}(a) = \operatorname{ones}(c)$.

The equivalence class of a string $a$ is $[a] = \{b \in Q \mid \operatorname{ones}(b) = \operatorname{ones}(a)\}$, the set of all binary strings with the same number of 1s.
