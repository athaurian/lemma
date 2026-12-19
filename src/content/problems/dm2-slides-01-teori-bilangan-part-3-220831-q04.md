---
id: "dm2-slides-01-teori-bilangan-part-3-220831-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 3)"
paper_slug: "dm2-slides-01-teori-bilangan-part-3-220831"
question_number: 4
question_label: "Motivasi"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-3-220831-q04.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 17)"
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 20)"
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 21)"
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 22)"
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights. The file name carries the date code 220831."
---

## Problem

Sebuah bilangan $n$ jika dibagi 3 akan bersisa 2; jika dibagi 5, sisanya 3; dan jika dibagi 7, sisanya 2. Berapakah $n$?

Pertanyaan di atas ekivalen dengan mencari solusi dari sistem kongruensi berikut:
$$x \equiv 2 \pmod 3, \qquad x \equiv 3 \pmod 5, \qquad x \equiv 2 \pmod 7.$$

## Hint

Use the Chinese remainder theorem: $m = 3\cdot 5\cdot 7$, $M_k = m/m_k$, and $y_k$ is the inverse of $M_k$ modulo $m_k$.

## Solution

The moduli $3$, $5$ and $7$ are pairwise coprime, so the Chinese remainder theorem applies. Let
$$m = 3\cdot 5\cdot 7 = 105, \qquad M_1 = \frac{105}{3} = 35, \qquad M_2 = \frac{105}{5} = 21, \qquad M_3 = \frac{105}{7} = 15.$$
Find the inverses $y_k$ of $M_k$ modulo $m_k$:
- $35 \equiv 2 \pmod 3$ and $2\cdot 2 = 4 \equiv 1 \pmod 3$, so $y_1 = 2$.
- $21 \equiv 1 \pmod 5$, so $y_2 = 1$.
- $15 \equiv 1 \pmod 7$, so $y_3 = 1$.

Then
$$x \equiv a_1M_1y_1 + a_2M_2y_2 + a_3M_3y_3 = 2\cdot 35\cdot 2 + 3\cdot 21\cdot 1 + 2\cdot 15\cdot 1$$
$$= 140 + 63 + 30 = 233 \equiv 23 \pmod{105}.$$
As a check, $23 = 7\cdot 3 + 2$, $23 = 4\cdot 5 + 3$ and $23 = 3\cdot 7 + 2$. Every solution is $n \equiv 23 \pmod{105}$, and the least positive one is $\boxed{23}$.

