---
id: "dm2-slides-akar-primitif-modulo-logaritma-diskret-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Akar Primitif Modulo & Logaritma Diskret"
paper_slug: "dm2-slides-akar-primitif-modulo-logaritma-diskret"
question_number: 4
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-akar-primitif-modulo-logaritma-diskret-q04.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/Akar Primitif Modulo - logaritma diskret.pdf (p. 9-10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term."
  - "The question is posed on slide 9 and worked on slide 10."
---

## Problem

Berapa logaritma diskrit dari $3$ dan $5$ modulo $11$ pada basis $2$?

## Hint

The discrete logarithm of $a$ to base $2$ is the exponent $e$ with $2^e \equiv a \pmod{11}$. Build the table of powers of $2$ modulo $11$.

## Solution

Since $2$ is a primitive root modulo $11$, the powers $2^e$ with $0 \le e \le 10$ run through every nonzero residue exactly once, so each $a$ has a unique discrete logarithm. The powers are
$$2^1 \equiv 2, \quad 2^2 \equiv 4, \quad 2^3 \equiv 8, \quad 2^4 \equiv 16 \equiv 5, \quad 2^5 \equiv 10 \equiv -1 \pmod{11},$$
$$2^6 \equiv -2 \equiv 9, \quad 2^7 \equiv 18 \equiv 7, \quad 2^8 \equiv 14 \equiv 3, \quad 2^9 \equiv 6, \quad 2^{10} \equiv 12 \equiv 1 \pmod{11}.$$
From $2^8 \equiv 3 \pmod{11}$ we get $\log_2 3 = 8$, and from $2^4 \equiv 5 \pmod{11}$ we get $\log_2 5 = 4$.
