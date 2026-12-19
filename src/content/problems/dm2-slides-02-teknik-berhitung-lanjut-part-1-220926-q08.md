---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q08"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 8
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q08.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (Contoh 2, answer on slides 17-18). The deck prints no academic year, term, or point weights."
  - "Slide 18 is an alternative tree explanation of the same answer and was not extracted as a separate problem."
---

## Problem

Pada sebuah pulau yang tidak ada kelinci, ditempatkan sepasang kelinci jantan dan betina. Setelah berumur 2 bulan, setiap pasang kelinci akan melahirkan sepasang kelinci jantan dan betina lagi setiap bulan. Jika tidak ada kelinci yang mati, berapa jumlah pasangan kelinci pada pulau itu setelah $n$ bulan ditempatkan pasangan pertama?

## Hint

Track pairs by age. A pair produces one new pair per month once it is at least 2 months old, so the total follows a second-order recurrence.

## Solution

Write $a_n$ for the number of pairs after $n$ months, with $a_0 = 1$ (the initial pair) and $a_1 = 1$ (nothing is old enough to give birth yet). At month $n$, every pair alive at month $n-1$ is still present, and every pair that is at least 2 months old adds one newborn pair. A pair is at least 2 months old at month $n$ exactly when it was already alive at month $n-2$, so the number of newborn pairs is $a_{n-2}$ and
$$a_n = a_{n-1} + a_{n-2}, \qquad a_0 = a_1 = 1.$$
The values are Fibonacci numbers, $a_n = F_{n+1}$, starting $1, 1, 2, \dots$