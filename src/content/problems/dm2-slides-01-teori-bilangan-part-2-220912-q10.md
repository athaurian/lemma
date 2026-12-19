---
id: "dm2-slides-01-teori-bilangan-part-2-220912-q10"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 2)"
paper_slug: "dm2-slides-01-teori-bilangan-part-2-220912"
question_number: 10
question_label: "Latihan"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-2-220912-q10.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 2) 220912.pdf (p. 28)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220912."
---

## Problem

Berapakah $\gcd(240, 139)$?

Berapakah $\gcd(414, 662)$?

Berapakah $\gcd(252, 198)$?

## Hint

Apply the Euclidean algorithm to each pair, dividing and keeping the remainder until it becomes zero.

## Solution

For $240$ and $139$:
$$240 = 139 \cdot 1 + 101, \quad 139 = 101 \cdot 1 + 38, \quad 101 = 38 \cdot 2 + 25,$$
$$38 = 25 \cdot 1 + 13, \quad 25 = 13 \cdot 1 + 12, \quad 13 = 12 \cdot 1 + 1, \quad 12 = 1 \cdot 12 + 0,$$
so $\gcd(240, 139) = 1$.

For $414$ and $662$:
$$662 = 414 \cdot 1 + 248, \quad 414 = 248 \cdot 1 + 166, \quad 248 = 166 \cdot 1 + 82,$$
$$166 = 82 \cdot 2 + 2, \quad 82 = 2 \cdot 41 + 0,$$
so $\gcd(414, 662) = 2$.

For $252$ and $198$:
$$252 = 198 \cdot 1 + 54, \quad 198 = 54 \cdot 3 + 36, \quad 54 = 36 \cdot 1 + 18, \quad 36 = 18 \cdot 2 + 0,$$
so $\gcd(252, 198) = 18$.
