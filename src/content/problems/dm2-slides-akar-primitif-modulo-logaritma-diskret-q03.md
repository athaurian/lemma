---
id: "dm2-slides-akar-primitif-modulo-logaritma-diskret-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Akar Primitif Modulo & Logaritma Diskret"
paper_slug: "dm2-slides-akar-primitif-modulo-logaritma-diskret"
question_number: 3
question_label: "Latihan"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-akar-primitif-modulo-logaritma-diskret-q03.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/Akar Primitif Modulo - logaritma diskret.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term."
---

## Problem

Berapakah akar primitif modulo $5$?

## Hint

An element of $\mathbb{Z}_5^* = \{1, 2, 3, 4\}$ is a primitive root when its order is $\varphi(5) = 4$. Compute the order of each element.

## Solution

Because $\varphi(5) = 5 - 1 = 4$, the primitive roots modulo $5$ are exactly the elements of $\mathbb{Z}_5^* = \{1, 2, 3, 4\}$ of order $4$.

- $1^1 \equiv 1 \pmod 5$, which gives the order $1$.
- $2^1 \equiv 2$, $2^2 \equiv 4$, $2^3 \equiv 3$, $2^4 \equiv 1 \pmod 5$, giving order $4$.
- $3^1 \equiv 3$, $3^2 \equiv 9 \equiv 4$, $3^3 \equiv 2$, $3^4 \equiv 1 \pmod 5$, so the order of $3$ is $4$.
- $4^1 \equiv 4$, $4^2 \equiv 16 \equiv 1 \pmod 5$, so the order of $4$ is $2$.

Hence the primitive roots modulo $5$ are $2$ and $3$.
