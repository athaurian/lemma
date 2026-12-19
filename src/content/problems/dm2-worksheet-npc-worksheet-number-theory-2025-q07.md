---
id: "dm2-worksheet-npc-worksheet-number-theory-2025-q07"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet: Number Theory (Discrete Mathematics 2)"
paper_slug: "dm2-worksheet-npc-worksheet-number-theory-2025"
question_number: 7
question_label: "6"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet-number-theory-2025-q07.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/Worksheet Number Theory - 2025.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Row 6 repeats the exercise system of row 5, here for back substitution. The two entries share a statement but keep separate solutions."
---

## Problem

$$
\begin{aligned}
x &\equiv 1 \pmod{2}\\
x &\equiv 2 \pmod{3}\\
x &\equiv 3 \pmod{5}
\end{aligned}
$$

..... compute $x$?

## Hint

Eliminate the moduli one at a time. Solve the first congruence for $x$, substitute into the second, then into the third.

## Solution

From $x \equiv 1 \pmod 2$, write $x = 2k + 1$.

Substitute into $x \equiv 2 \pmod 3$:

$$2k + 1 \equiv 2 \pmod 3 \implies 2k \equiv 1 \pmod 3.$$

Multiplying by $2$, the inverse of $2$ modulo $3$, gives $k \equiv 2 \pmod 3$, so $k = 3m + 2$ and

$$x = 2(3m + 2) + 1 = 6m + 5.$$

Substitute into $x \equiv 3 \pmod 5$:

$$6m + 5 \equiv 3 \pmod 5 \implies 6m \equiv -2 \equiv 3 \pmod 5.$$

Since $6 \equiv 1 \pmod 5$, this gives $m \equiv 3 \pmod 5$, so $m = 5n + 3$ and

$$x = 6(5n + 3) + 5 = 30n + 23.$$

Hence $x \equiv \boxed{23} \pmod{30}$, the same solution set the Chinese Remainder Theorem gives for this system.
