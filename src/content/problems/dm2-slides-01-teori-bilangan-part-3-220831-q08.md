---
id: "dm2-slides-01-teori-bilangan-part-3-220831-q08"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 3)"
paper_slug: "dm2-slides-01-teori-bilangan-part-3-220831"
question_number: 8
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide example with an explain task. The deck prints no academic year, term, or point weights. The file name carries the date code 220831."
---

## Problem

561 adalah bilangan Carmichael. (Jelaskan!)

## Hint

A Carmichael number is a composite $n$ with $b^{n-1} \equiv 1 \pmod n$ for every $b$ coprime to $n$. Factor $561$ and apply Fermat's little theorem modulo each prime factor.

## Solution

First, $561 = 3 \cdot 11 \cdot 17$, so $561$ is composite.

Let $b$ be any integer with $\gcd(b,561) = 1$. Then $b$ is divisible by none of $3$, $11$ and $17$, so Fermat's little theorem applies modulo each prime factor:
$$b^{2} \equiv 1 \pmod 3, \qquad b^{10} \equiv 1 \pmod{11}, \qquad b^{16} \equiv 1 \pmod{17}.$$
The exponent $560$ is a multiple of $2$, of $10$ and of $16$:
$$560 = 2\cdot 280 = 10\cdot 56 = 16\cdot 35.$$
Hence
$$b^{560} \equiv 1 \pmod 3, \qquad b^{560} \equiv 1 \pmod{11}, \qquad b^{560} \equiv 1 \pmod{17}.$$
Since $3$, $11$ and $17$ are pairwise coprime, $561 = 3\cdot 11\cdot 17$ divides $b^{560} - 1$, that is
$$b^{560} \equiv 1 \pmod{561}.$$
This holds for every $b$ coprime to $561$, so $561$ is a Carmichael number. Equivalently, Korselt's criterion holds: $561$ is squarefree and $p-1$ divides $560$ for each prime $p \mid 561$ (namely $2$, $10$ and $16$).

