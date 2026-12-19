---
id: "dm2-slides-01-teori-bilangan-part-3-220831-q10"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 3)"
paper_slug: "dm2-slides-01-teori-bilangan-part-3-220831"
question_number: 10
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-3-220831-q10.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 37)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide question. The deck prints no academic year, term, or point weights. The file name carries the date code 220831."
---

## Problem

Berapa logaritma diskrit dari 3 dan 5 modulo 11 pada basis 2?

## Hint

The discrete logarithm of $a$ to base $r$ modulo $p$ is the exponent $e$ with $r^e \equiv a \pmod p$. List the powers of $2$ modulo $11$.

## Solution

The powers of $2$ modulo $11$ are
$$2^1 = 2, \quad 2^2 = 4, \quad 2^3 = 8, \quad 2^4 = 5, \quad 2^5 = 10,$$
$$2^6 = 9, \quad 2^7 = 7, \quad 2^8 = 3, \quad 2^9 = 6, \quad 2^{10} = 1.$$
So $2^8 \equiv 3$ and $2^4 \equiv 5$, which gives
$$\log_2 3 = \boxed{8}, \qquad \log_2 5 = \boxed{4}$$
modulo $11$.

