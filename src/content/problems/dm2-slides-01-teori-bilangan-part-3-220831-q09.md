---
id: "dm2-slides-01-teori-bilangan-part-3-220831-q09"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 3)"
paper_slug: "dm2-slides-01-teori-bilangan-part-3-220831"
question_number: 9
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-3-220831-q09.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide claims that 2 and 3 are primitive roots modulo 11, but the order of 3 modulo 11 is 5, so only 2 is primitive. The statement is transcribed verbatim and the solution corrects the claim."
  - "The deck prints no academic year, term, or point weights. The file name carries the date code 220831."
---

## Problem

2 dan 3 adalah akar primitif modulo 11. (Jelaskan!)

## Hint

A primitive root modulo a prime $p$ is a residue whose powers produce every nonzero residue, that is an element of order $p-1$. Compute the powers of $2$ and of $3$ modulo $11$.

## Solution

Powers of $2$ modulo $11$:
$$2, 4, 8, 5, 10, 9, 7, 3, 6, 1.$$
They run through all ten nonzero residues before returning to $1$, so $\operatorname{ord}_{11}(2) = 10$ and $2$ is a primitive root.

Powers of $3$ modulo $11$:
$$3, 9, 5, 4, 1.$$
Since $3^5 = 243 = 22\cdot 11 + 1$, that is $3^5 \equiv 1 \pmod{11}$, the order of $3$ is $5$, not $10$, so $3$ is not a primitive root. The primitive roots modulo $11$ are $2$, $6$, $7$ and $8$, hence the claim holds only for $2$.

