---
id: "dm2-worksheet-npc-worksheet-number-theory-2025-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet: Number Theory (Discrete Mathematics 2)"
paper_slug: "dm2-worksheet-npc-worksheet-number-theory-2025"
question_number: 3
question_label: "2"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/Worksheet Number Theory - 2025.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The Exercise cell of row 2 is empty. The problem uses the task printed in the Topic cell."
---

## Problem

Find the gcd of two numbers.

If $a = bq + r$ then $\gcd(a,b) = \gcd(b,r)$

## Hint

Apply the identity repeatedly until the remainder is 0, then read off the last nonzero remainder.

## Solution

The algorithm rests on one identity. If $a = bq + r$, then a common divisor of $a$ and $b$ divides $r = a - bq$, and a common divisor of $b$ and $r$ divides $a = bq + r$. The two pairs therefore have the same common divisors, hence $\gcd(a,b) = \gcd(b,r)$.

Apply the identity to the worked pair $414$ and $662$:

$$662 = 414 \cdot 1 + 248$$
$$414 = 248 \cdot 1 + 166$$
$$248 = 166 \cdot 1 + 82$$
$$166 = 82 \cdot 2 + 2$$
$$82 = 2 \cdot 41 + 0$$

The last nonzero remainder is $\boxed{2}$, so $\gcd(414,662) = \gcd(82,2) = 2$. For any other pair, repeat the division until a zero remainder appears. The remainders strictly decrease, so the process terminates, and the final nonzero remainder divides both original numbers.
