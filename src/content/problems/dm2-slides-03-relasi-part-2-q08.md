---
id: "dm2-slides-03-relasi-part-2-q08"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi (Part 2)"
paper_slug: "dm2-slides-03-relasi-part-2"
question_number: 8
question_label: "Slide 17"
points: null
language: "id"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 2.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
---

## Problem

$R$ adalah relasi pada himpunan semua binary string sedemikian hingga $a\,R\,b$ jika dan hanya jika $a$ dan $b$ memiliki jumlah angka 1 yang sama.

Apakah kelas ekuivalen untuk binary string $011$ pada relasi ekuivalen $R$?

## Hint

Count the 1s in $011$, then collect every binary string with that same count.

## Solution

The string $011$ has exactly two 1s, so

$$[011] = \{b \in Q \mid \operatorname{ones}(b) = 2\},$$

that is, all binary strings with exactly two 1s, such as $11$, $011$, and $110$. Pairs such as $(011, 11)$ and $(011, 110)$ belong to $R$.
