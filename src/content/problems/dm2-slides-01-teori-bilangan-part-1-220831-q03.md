---
id: "dm2-slides-01-teori-bilangan-part-1-220831-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 1)"
paper_slug: "dm2-slides-01-teori-bilangan-part-1-220831"
question_number: 3
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 1) 220831.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220831."
---

## Problem

Jika $n$ dan $d$ adalah bilangan bulat positif, maka berapa banyaknya bilangan bulat positif yang habis dibagi oleh $d$ yang tidak boleh melebihi $n$?

## Hint

List the multiples as $d \cdot k$ and count the $k$ that keep $d \cdot k \le n$.

## Solution

The positive integers divisible by $d$ are exactly $d \cdot k$ with $k$ a positive integer. The condition $d \cdot k \le n$ is equivalent to $k \le n/d$.

The positive integers $k$ with $k \le n/d$ are $1, 2, \ldots, \lfloor n/d \rfloor$, which gives exactly
$$\left\lfloor \frac{n}{d} \right\rfloor = n \operatorname{div} d$$
values of $k$. The floor equals $n \operatorname{div} d$ because $d > 0$.

For example, $n = 100$ and $d = 7$ give $\lfloor 100/7 \rfloor = 14$ multiples, namely $7, 14, \ldots, 98$.