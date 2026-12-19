---
id: "dm2-worksheet-npc-worksheet-number-theory-2025-q06"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet: Number Theory (Discrete Mathematics 2)"
paper_slug: "dm2-worksheet-npc-worksheet-number-theory-2025"
question_number: 6
question_label: "5"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet-number-theory-2025-q06.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/Worksheet Number Theory - 2025.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Row 5 and row 6 print the same exercise system, row 5 for the Chinese Remainder Theorem and row 6 for back substitution. Both rows are kept."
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

The moduli 2, 3 and 5 are pairwise coprime. Build $M_k = m/m_k$, invert each $M_k$ modulo $m_k$, and combine the terms $a_k M_k y_k$.

## Solution

Here $m_1 = 2$, $m_2 = 3$, $m_3 = 5$ are pairwise relatively prime, with $a_1 = 1$, $a_2 = 2$, $a_3 = 3$.

**Step 1.** $m = m_1 m_2 m_3 = 2 \cdot 3 \cdot 5 = 30$.

**Step 2.** $M_1 = m/m_1 = 15$, $M_2 = m/m_2 = 10$, $M_3 = m/m_3 = 6$.

**Step 3.** Invert each $M_k$ modulo $m_k$. Since $15 \equiv 1 \pmod 2$, $10 \equiv 1 \pmod 3$ and $6 \equiv 1 \pmod 5$, the inverses are $y_1 = y_2 = y_3 = 1$.

**Step 4.** Combine:

$$x \equiv a_1 M_1 y_1 + a_2 M_2 y_2 + a_3 M_3 y_3 = 1 \cdot 15 \cdot 1 + 2 \cdot 10 \cdot 1 + 3 \cdot 6 \cdot 1$$
$$x \equiv 15 + 20 + 18 = 53 \equiv \boxed{23} \pmod{30}.$$

Check: $23 \equiv 1 \pmod 2$, $23 \equiv 2 \pmod 3$ and $23 \equiv 3 \pmod 5$. The solutions are $x = 23 + 30k$.
