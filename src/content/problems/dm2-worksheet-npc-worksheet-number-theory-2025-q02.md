---
id: "dm2-worksheet-npc-worksheet-number-theory-2025-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet: Number Theory (Discrete Mathematics 2)"
paper_slug: "dm2-worksheet-npc-worksheet-number-theory-2025"
question_number: 2
question_label: "1"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet-number-theory-2025-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/Worksheet Number Theory - 2025.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The printed result 3^200 mod 100 = 1 stands in the Exercise cell and is kept verbatim."
  - "The row's Example cell demonstrates the square-and-multiply algorithm this exercise applies."
---

## Problem

$$3^{200} \bmod 100 = 1$$

## Hint

Write the exponent in binary and use square-and-multiply: keep a running power, square it modulo 100 at each step, and multiply into an accumulator only where the bit is 1.

## Solution

Since $200 = 128 + 64 + 8$, the exponent is $200 = (11001000)_2$. Repeated squaring modulo $100$:

$$3^{1} = 3, \quad 3^{2} = 9, \quad 3^{4} = 81, \quad 3^{8} = 6561 \equiv 61,$$
$$3^{16} \equiv 61^{2} = 3721 \equiv 21, \quad 3^{32} \equiv 21^{2} = 441 \equiv 41, \quad 3^{64} \equiv 41^{2} = 1681 \equiv 81,$$
$$3^{128} \equiv 81^{2} = 6561 \equiv 61 \pmod{100}.$$

Multiply the powers that correspond to the 1-bits $128$, $64$ and $8$:

$$3^{200} = 3^{128} \cdot 3^{64} \cdot 3^{8} \equiv 61 \cdot 81 \cdot 61 \pmod{100}.$$

Now $61 \cdot 81 = 4941 \equiv 41$ and $41 \cdot 61 = 2501 \equiv 1$, hence $3^{200} \bmod 100 = \boxed{1}$, matching the printed result.
