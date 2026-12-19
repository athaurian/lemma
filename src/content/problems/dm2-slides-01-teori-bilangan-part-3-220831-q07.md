---
id: "dm2-slides-01-teori-bilangan-part-3-220831-q07"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 3)"
paper_slug: "dm2-slides-01-teori-bilangan-part-3-220831"
question_number: 7
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-3-220831-q07.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 34)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide example with an explain task. The deck prints no academic year, term, or point weights. The file name carries the date code 220831."
---

## Problem

341 adalah pseudoprima terhadap basis 2. (Jelaskan!)

## Hint

A pseudoprime to base $b$ is a composite $n$ with $b^{n-1} \equiv 1 \pmod n$. Factor $341$ and show $2^{340} \equiv 1 \pmod{341}$.

## Solution

First, $341 = 11 \cdot 31$, so $341$ is composite.

Next compute modulo $341$. Since $2^{10} = 1024 = 3\cdot 341 + 1$,
$$2^{10} \equiv 1 \pmod{341}.$$
Raising to the 34th power,
$$2^{340} = (2^{10})^{34} \equiv 1^{34} \equiv 1 \pmod{341}.$$
So $341$ satisfies the Fermat congruence $2^{n-1} \equiv 1 \pmod n$ for $n = 341$ even though $341$ is not prime. That is exactly what it means to be a pseudoprime to base $2$.

