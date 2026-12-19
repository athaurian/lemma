---
id: "dm2-postclass-quiz-07-q11"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 07 - Tipe B (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-07-b"
question_number: 5
question_label: "5B"
points: 12
language: "id"
topics:
  - "relations"
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ7/Solusi PCQ-07.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 2 April 2026) as 2025/2026 Even."
  - "The rubric's set listing is malformed: its second element prints as '(d, e), d' instead of a proper triple."
---

## Problem

Diberikan $B = \{d, e, f\}$. Berapa banyak relasi berbeda yang dapat dibuat pada himpunan $(B \times B) \times B$ ? Jelaskan jawaban Anda.

## Hint

A relation on a set $X$ is an arbitrary subset of $X \times X$, so count the elements of $X$ and then count subsets.

## Solution

Here $X = (B \times B) \times B$. Since $|B| = 3$,

$$|X| = (3 \cdot 3) \cdot 3 = 27.$$

A relation on $X$ is by definition a subset of $X \times X$, and

$$|X \times X| = 27 \cdot 27 = 729.$$

Each of the $729$ ordered pairs can independently be included or excluded, so the number of relations is

$$2^{729} = 2^{27 \cdot 27}.$$

The rubric writes this as $2^{27.27}$, using the dot for multiplication.

## Rubric Notes

Point weight printed in the source: 12 points.

Official solution, verbatim (math in KaTeX):

- $(B \times B) \times B = \{((d, d), d), (d, e), d, \ldots, ((f, f), f)\}$ dengan jumlah anggota $27$.
- Relasi pada $(B \times B) \times B$ merupakan himpunan bagian dari produk kartesis $((B \times B) \times B) \times ((B \times B) \times B)$ yang beranggotakan $27 \times 27$ elemen.
- Berarti jumlah relasi berbeda yang dapat dibuat adalah $2^{27.27}$.
