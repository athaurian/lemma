---
id: "dm2-slides-akar-primitif-modulo-logaritma-diskret-q05"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Akar Primitif Modulo & Logaritma Diskret"
paper_slug: "dm2-slides-akar-primitif-modulo-logaritma-diskret"
question_number: 5
question_label: "Latihan"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-akar-primitif-modulo-logaritma-diskret-q05.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/Akar Primitif Modulo - logaritma diskret.pdf (p. 10-11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term."
  - "The exercise appears on slide 10 and is repeated on slide 11."
---

## Problem

Berapa logaritma diskrit dari $4$ modulo $5$ pada basis $3$?

## Hint

Check that $3$ is a primitive root modulo $5$, then find the exponent $e$ with $0 \le e \le 4$ such that $3^e \equiv 4 \pmod 5$.

## Solution

The powers of $3$ modulo $5$ are
$$3^1 \equiv 3, \quad 3^2 \equiv 9 \equiv 4, \quad 3^3 \equiv 2, \quad 3^4 \equiv 1 \pmod 5,$$
so the order of $3$ is $4 = \varphi(5)$ and $3$ is a primitive root modulo $5$. Since $3^2 \equiv 4 \pmod 5$, the discrete logarithm of $4$ to base $3$ is $\log_3 4 = 2$.
