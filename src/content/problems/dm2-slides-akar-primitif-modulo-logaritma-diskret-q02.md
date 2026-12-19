---
id: "dm2-slides-akar-primitif-modulo-logaritma-diskret-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Akar Primitif Modulo & Logaritma Diskret"
paper_slug: "dm2-slides-akar-primitif-modulo-logaritma-diskret"
question_number: 2
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-akar-primitif-modulo-logaritma-diskret-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/Akar Primitif Modulo - logaritma diskret.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term."
---

## Problem

Apakah $3$ adalah akar primitif modulo $11$?

## Hint

Again $\varphi(11) = 10$. A primitive root must satisfy $3^d \not\equiv 1 \pmod{11}$ for every divisor $d$ of $10$ with $d \neq 10$.

## Solution

Since $\varphi(11) = 10$, a primitive root modulo $11$ must have order $10$. The slide computes the powers of $3$:
$$3^1 \equiv 3, \quad 3^2 \equiv 9, \quad 3^3 \equiv 27 \equiv 5, \quad 3^4 \equiv 15 \equiv 4, \quad 3^5 \equiv 12 \equiv 1 \pmod{11}.$$
The intermediate values multiply the previous residue by $3$: $3 \cdot 5 = 15 \equiv 4$ and $3 \cdot 4 = 12 \equiv 1$. Because $3^5 \equiv 1$ and $5 < 10$ divides $10$, the order of $3$ is at most $5$, not $10$. Equivalently, if $3$ were a primitive root then $3^d \not\equiv 1 \pmod{11}$ for every divisor $d$ of $10$ with $d \neq 10$, namely $d = 1, 2, 5$, and the condition fails at $d = 5$. Hence $3$ is not a primitive root modulo $11$.
