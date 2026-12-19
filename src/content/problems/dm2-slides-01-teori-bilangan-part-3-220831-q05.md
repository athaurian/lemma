---
id: "dm2-slides-01-teori-bilangan-part-3-220831-q05"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 3)"
paper_slug: "dm2-slides-01-teori-bilangan-part-3-220831"
question_number: 5
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-3-220831-q05.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 28)"
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 29)"
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 30)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights. The file name carries the date code 220831."
---

## Problem

Gunakan Back Substitution untuk mencari solusi $x$ yang memenuhi sistem kongruensi linier berikut:
$$x \equiv 1 \pmod 5, \qquad x \equiv 2 \pmod 6, \qquad x \equiv 3 \pmod 7.$$

## Hint

Start from $x = 1 + 5t$, substitute into the next congruence, solve for $t$, then substitute the result into the third congruence.

## Solution

From $x \equiv 1 \pmod 5$ write $x = 1 + 5t$. Substituting into $x \equiv 2 \pmod 6$:
$$1 + 5t \equiv 2 \pmod 6 \implies 5t \equiv 1 \pmod 6.$$
Since $5 \equiv -1 \pmod 6$, this is $-t \equiv 1$, so $t \equiv -1 \equiv 5 \pmod 6$, that is $t = 5 + 6u$. Then
$$x = 1 + 5(5 + 6u) = 26 + 30u.$$
Substituting into $x \equiv 3 \pmod 7$:
$$26 + 30u \equiv 3 \pmod 7 \implies 30u \equiv -23 \pmod 7.$$
Modulo $7$, $30 \equiv 2$ and $-23 \equiv 5$, so $2u \equiv 5$. Since $2^{-1} \equiv 4 \pmod 7$, $u \equiv 20 \equiv 6 \pmod 7$, that is $u = 6 + 7v$. Then
$$x = 26 + 30(6 + 7v) = 206 + 210v.$$
Hence $\boxed{x \equiv 206 \pmod{210}}$. As a check, $206 \bmod 5 = 1$, $206 \bmod 6 = 2$ and $206 \bmod 7 = 3$.

