---
id: "dm2-postclass-quiz-07-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 - Tipe A (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-07-a"
question_number: 5
question_label: "5A"
points: 12
language: "id"
topics:
  - "relations"
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 2 April 2026) as 2025/2026 Even."
  - "The source prints 'himpunan × A × A' with the first A missing; the official solution works with A × A × A."
---

## Problem

Diberikan $A = \{p, q, r\}$. Berapa banyak relasi berbeda yang dapat dibuat pada himpunan $\times A \times A$ ? Jelaskan jawaban Anda.

## Hint

A relation on a set $X$ is an arbitrary subset of $X \times X$, so count the elements of $X$ and then count subsets.

## Solution

Here $X = A \times A \times A$. Since $|A| = 3$,

$$|A \times A \times A| = 3 \cdot 3 \cdot 3 = 27.$$

A relation on $X$ is by definition a subset of $X \times X$, and

$$|X \times X| = 27 \cdot 27 = 729.$$

Each of the $729$ ordered pairs can independently be included or excluded, so the number of relations is

$$2^{729} = 2^{27 \cdot 27}.$$

The rubric writes this as $2^{27.27}$, using the dot for multiplication.

## Rubric Notes

Point weight printed in the source: 12 points.

Official solution, verbatim (math in KaTeX):

- $A \times A \times A = \{(p, p, p), (p, p, q), \ldots, (r, r, r)\}$ dengan jumlah anggota $27$.
- Relasi pada $A \times A \times A$ merupakan himpunan bagian dari produk kartesis $(A \times A \times A) \times (A \times A \times A)$ yang beranggotakan $27 \times 27$ elemen.
- Berarti jumlah relasi berbeda yang dapat dibuat adalah $2^{27.27}$.
