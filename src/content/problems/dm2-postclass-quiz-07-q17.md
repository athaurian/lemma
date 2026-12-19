---
id: "dm2-postclass-quiz-07-q17"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 - Tipe C (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-07-c"
question_number: 5
question_label: "5C"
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

Diberikan $C = \{s, t, u\}$ Berapa banyak relasi berbeda yang dapat dibuat pada himpunan $C \times (C \times C)$? Jelaskan jawaban Anda.

## Hint

A relation on a set $X$ is an arbitrary subset of $X \times X$, so count the elements of $X$ and then count subsets.

## Solution

Here $X = C \times (C \times C)$. Since $|C| = 3$,

$$|X| = 3 \cdot (3 \cdot 3) = 27.$$

A relation on $X$ is by definition a subset of $X \times X$, and

$$|X \times X| = 27 \cdot 27 = 729.$$

Each of the $729$ ordered pairs can independently be included or excluded, so the number of relations is

$$2^{729} = 2^{27 \cdot 27}.$$

The rubric writes this as $2^{27.27}$, using the dot for multiplication.

## Rubric Notes

Point weight printed in the source: 12 points.

Official solution, verbatim (math in KaTeX):

- $C \times (C \times C) = \{(s, (s, s)), (s, (s, u)), \ldots, (u, (u, u))\}$ dengan jumlah anggota $27$.
- Relasi pada $C \times (C \times C)$ merupakan himpunan bagian dari produk kartesis $(C \times (C \times C)) \times (C \times (C \times C))$ yang beranggotakan $27 \times 27$ elemen.
- Berarti jumlah relasi berbeda yang dapat dibuat adalah $2^{27.27}$.
