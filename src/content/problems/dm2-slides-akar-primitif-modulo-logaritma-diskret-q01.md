---
id: "dm2-slides-akar-primitif-modulo-logaritma-diskret-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Akar Primitif Modulo & Logaritma Diskret"
paper_slug: "dm2-slides-akar-primitif-modulo-logaritma-diskret"
question_number: 1
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-akar-primitif-modulo-logaritma-diskret-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/Akar Primitif Modulo - logaritma diskret.pdf (p. 5-6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term."
  - "Worked example spanning slides 5 and 6."
---

## Problem

Apakah $2$ adalah akar primitif modulo $11$?

## Hint

A primitive root modulo a prime $p$ has order $\varphi(p) = p - 1$. Compute the powers of $2$ modulo $11$, or just check $2^1$, $2^2$ and $2^5$.

## Solution

Since $11$ is prime, $\varphi(11) = 11 - 1 = 10$. A primitive root modulo $11$ must have order $10$, meaning $g^{10} \equiv 1 \pmod{11}$ and no smaller exponent gives $1$.

The powers of $2$ modulo $11$ are
$$2^1 \equiv 2, \quad 2^2 \equiv 4, \quad 2^3 \equiv 8, \quad 2^4 \equiv 5, \quad 2^5 \equiv 10 \equiv -1 \pmod{11},$$
$$2^6 \equiv 9, \quad 2^7 \equiv 7, \quad 2^8 \equiv 3, \quad 2^9 \equiv 6, \quad 2^{10} \equiv 1 \pmod{11}.$$
No exponent smaller than $10$ gives $1$. It suffices to check the divisors $1, 2, 5$ of $10$ (every divisor except $10$): $2^1 = 2$, $2^2 = 4$ and $2^5 \equiv 10 \not\equiv 1$. The order of $2$ is $10$, so $2$ is a primitive root modulo $11$.
