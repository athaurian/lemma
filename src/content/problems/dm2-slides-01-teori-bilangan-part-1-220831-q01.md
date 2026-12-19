---
id: "dm2-slides-01-teori-bilangan-part-1-220831-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 1)"
paper_slug: "dm2-slides-01-teori-bilangan-part-1-220831"
question_number: 1
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-1-220831-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 1) 220831.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220831."
---

## Problem

Apakah $5 \mid 100$?

Apakah $33 \mid 166$?

## Hint

$a \mid b$ means $b = a \cdot c$ for an integer $c$. Either exhibit such a $c$ or show that no integer works.

## Solution

For $5 \mid 100$: yes. $100 = 20 \cdot 5$ and $20$ is an integer, so $5$ divides $100$.

For $33 \mid 166$: no. For integer $c$, the value $33c$ closest to $166$ is $33 \cdot 5 = 165$, and $166 \neq 33 \cdot 5$. Since $33 \cdot 5 < 166 < 33 \cdot 6 = 198$, no integer $c$ satisfies $166 = 33c$, so $33 \nmid 166$.