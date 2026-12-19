---
id: "dm2-slides-03-relasi-part-1-q02"
course: "dm2"
academic_year: "2020/2021"
term: "Even"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 03 Relasi (Part 1)"
paper_slug: "dm2-slides-03-relasi-part-1"
question_number: 2
question_label: "Slide 8"
points: null
language: "id"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-03-relasi-part-1-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 1.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no point weights."
---

## Problem

Himpunan $A$ memiliki $m$ anggota dan himpunan $B$ memiliki $n$ anggota.

Berapa banyaknya anggota produk kartesius $A \times B$? Berapa banyaknya anggota produk kartesius $B \times A$?

## Hint

An element of $A \times B$ is an ordered pair, one choice from $A$ followed by one choice from $B$. Apply the multiplication rule.

## Solution

Every element of $A \times B$ is a pair $(a,b)$ with $a \in A$ and $b \in B$. Choosing $a$ gives $m$ possibilities and then $b$ gives $n$ possibilities, so
$$|A \times B| = m \cdot n.$$
Exchanging the roles of $A$ and $B$ gives
$$|B \times A| = n \cdot m.$$
The two counts are equal because multiplication is commutative. For the example on the slide, $m = 3$ and $n = 2$, so both products have $3 \cdot 2 = 6$ elements.
