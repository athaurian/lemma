---
id: "dm2-worksheet-npc-worksheet-number-theory-2025-q05"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet: Number Theory (Discrete Mathematics 2)"
paper_slug: "dm2-worksheet-npc-worksheet-number-theory-2025"
question_number: 5
question_label: "4"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet-number-theory-2025-q05.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/Worksheet Number Theory - 2025.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The row's Example solves 5x = 4 (mod 12) with the same inverse method used here."
---

## Problem

Find a solution to $17x \equiv 4 \pmod{20}$.

## Hint

The congruence is solvable because $\gcd(17,20) = 1$. Find the inverse of 17 modulo 20, then multiply both sides by it.

## Solution

Euclidean algorithm for $17$ and $20$:

$$20 = 17 \cdot 1 + 3$$
$$17 = 3 \cdot 5 + 2$$
$$3 = 2 \cdot 1 + 1$$
$$2 = 1 \cdot 2 + 0$$

Back-substitute:

$$1 = 3 - 2$$
$$1 = 3 - (17 - 5 \cdot 3) = 6 \cdot 3 - 17$$
$$1 = 6(20 - 17) - 17 = 6 \cdot 20 - 7 \cdot 17$$

The inverse of $17$ modulo $20$ is $-7 \equiv 13$. Multiply both sides of $17x \equiv 4 \pmod{20}$ by $13$:

$$x \equiv 13 \cdot 4 = 52 \equiv \boxed{12} \pmod{20}.$$

Check: $17 \cdot 12 = 204 = 10 \cdot 20 + 4 \equiv 4 \pmod{20}$. The full solution set is $x = 12 + 20k$.
