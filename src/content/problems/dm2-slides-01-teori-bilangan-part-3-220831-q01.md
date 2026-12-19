---
id: "dm2-slides-01-teori-bilangan-part-3-220831-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 3)"
paper_slug: "dm2-slides-01-teori-bilangan-part-3-220831"
question_number: 1
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-3-220831-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 5)"
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights. The file name carries the date code 220831."
---

## Problem

Carilah (jika ada) invers dari 3 modulo 7.

## Hint

An inverse of $a$ modulo $m$ is a residue $\bar a$ with $a\bar a \equiv 1 \pmod m$. Use the Euclidean algorithm to write $\gcd(3,7)=1$ as a linear combination of $3$ and $7$.

## Solution

Since $\gcd(3,7)=1$, the inverse exists and is unique modulo $7$. The Euclidean algorithm gives
$$7 = 3\cdot 2 + 1,$$
so $1 = 7 - 3\cdot 2$, that is $3\cdot(-2) + 7\cdot 1 = 1$. Reducing modulo $7$,
$$3\cdot(-2) \equiv 1 \pmod 7.$$
So $\bar a = -2$ is an inverse. Every integer congruent to $-2$ modulo $7$ (for example $-9$, $5$, $12$) is also an inverse, and in the range $0 \le \bar a < 7$ the inverse is $\boxed{5}$.

