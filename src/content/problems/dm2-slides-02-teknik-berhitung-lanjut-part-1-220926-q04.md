---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 4
question_label: "Slide 7"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q04.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
---

## Problem

Berapa banyak cara yang dapat dilakukan untuk memberikan 1 emas, 1 perak, dan 1 perunggu kepada 100 orang peserta lomba marathon?

## Hint

The three medals are distinct, so order matters and repeats are impossible: count ordered selections of 3 people out of 100.

## Solution

Cara 1, multiplication rule: gold has 100 candidates, silver 99, bronze 98, so the number of ways is $100 \times 99 \times 98$.

Cara 2, permutations:
$$P_{100,3} = \frac{100!}{(100-3)!} = \frac{100 \times 99 \times 98 \times 97!}{97!} = 100 \times 99 \times 98 = \boxed{970{,}200}.$$