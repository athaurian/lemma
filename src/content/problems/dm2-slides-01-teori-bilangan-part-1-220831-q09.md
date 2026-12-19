---
id: "dm2-slides-01-teori-bilangan-part-1-220831-q09"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 1)"
paper_slug: "dm2-slides-01-teori-bilangan-part-1-220831"
question_number: 9
question_label: "Latihan"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 1) 220831.pdf (p. 47)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220831."
---

## Problem

Teorema: Untuk bilangan bulat $a$ dan bilangan bulat $d > 1$, berlaku:
$$a \operatorname{div} d = \left\lfloor \frac{a}{d} \right\rfloor$$
$$a \bmod d = a - d\left\lfloor \frac{a}{d} \right\rfloor$$

Bukti: (latihan)

## Hint

Write $a = dq + r$ with $0 \le r < d$ and compare $a/d = q + r/d$ with $q$.

## Solution

The division theorem gives unique integers $q$ and $r$ with
$$a = dq + r, \qquad 0 \le r < d,$$
where $q = a \operatorname{div} d$ and $r = a \bmod d$.

Dividing by $d > 0$ gives
$$\frac{a}{d} = q + \frac{r}{d}.$$
Because $0 \le r < d$, we have $0 \le r/d < 1$, which makes $q$ the greatest integer not exceeding $a/d$. Hence
$$\left\lfloor \frac{a}{d} \right\rfloor = q = a \operatorname{div} d.$$

Finally,
$$a - d\left\lfloor \frac{a}{d} \right\rfloor = dq + r - dq = r = a \bmod d.$$