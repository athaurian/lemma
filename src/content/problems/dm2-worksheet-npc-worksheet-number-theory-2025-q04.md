---
id: "dm2-worksheet-npc-worksheet-number-theory-2025-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet: Number Theory (Discrete Mathematics 2)"
paper_slug: "dm2-worksheet-npc-worksheet-number-theory-2025"
question_number: 4
question_label: "3"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet-number-theory-2025-q04.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/Worksheet Number Theory - 2025.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The worksheet prints s and t in the order of the example, with s multiplying 111 and t multiplying 201."
---

## Problem

$$\gcd(111,201) = s \cdot 111 + t \cdot 201$$

$s = ?$, $t = ?$

## Hint

Run the Euclidean algorithm on 111 and 201, then back-substitute to write the gcd as a combination of the two numbers.

## Solution

Euclidean algorithm:

$$201 = 111 \cdot 1 + 90$$
$$111 = 90 \cdot 1 + 21$$
$$90 = 21 \cdot 4 + 6$$
$$21 = 6 \cdot 3 + 3$$
$$6 = 3 \cdot 2 + 0$$

The last nonzero remainder gives $\gcd(111,201) = 3$. Back-substitute:

$$3 = 21 - 3 \cdot 6$$
$$3 = 21 - 3(90 - 4 \cdot 21) = 13 \cdot 21 - 3 \cdot 90$$
$$3 = 13(111 - 90) - 3 \cdot 90 = 13 \cdot 111 - 16 \cdot 90$$
$$3 = 13 \cdot 111 - 16(201 - 111) = 29 \cdot 111 - 16 \cdot 201$$

Hence $s = \boxed{29}$ and $t = \boxed{-16}$. Check: $29 \cdot 111 - 16 \cdot 201 = 3219 - 3216 = 3$.
