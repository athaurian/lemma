---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 3
question_label: "Slide 6"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
---

## Problem

Berapa banyak mahasiswa yang harus mengambil kelas MD2 sedemikian hingga paling tidak ada dua mahasiswa yang mendapat nilai akhir sama (dalam huruf)?

## Hint

Pigeonhole principle: count the possible letter grades, then one more student forces a repeat.

## Solution

A student can receive one of 9 letter grades: $A$, $A-$, $B+$, $B$, $B-$, $C+$, $C$, $D$, $E$.

With 9 students it is still possible that every grade is different, one student per grade. A 10th student must receive one of those same 9 grades, so two students then share a grade.

Hence at least $\boxed{10}$ students are needed.