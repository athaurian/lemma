---
id: "dm2-slides-01-teori-bilangan-part-1-220831-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 1)"
paper_slug: "dm2-slides-01-teori-bilangan-part-1-220831"
question_number: 4
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 1) 220831.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220831."
  - "Only the Monday case has a printed answer. Part (c) is ambiguous on the slide, and the solution assumes lectures on working days only, with no holidays."
---

## Problem

Ujian Tengah Semester (UTS) akan tiba pada hari ke-60 perkuliahan. Jika hari pertama perkuliahan jatuh pada hari Senin, maka UTS akan jatuh pada hari?

Bagaimana jika hari pertama perkuliahan jatuh pada hari Kamis? Hari apa UTS akan dimulai?

Bagaimana jika hari ke-60 perkuliahan hanya dengan memperhitungkan hari kerja saja? Hari apa UTS akan dimulai?

## Hint

Weekdays repeat every 7 days, so only $60 \bmod 7$ matters. Shift the starting weekday by that offset.

## Solution

**Senin as day 1.** The weekday repeats every $7$ days and $60 \bmod 7 = 4$. With day $1$ on Monday, residue $1$ is Monday, $2$ Tuesday, $3$ Wednesday and $4$ Thursday. Hence day $60$ is **Kamis** (Thursday).

**Kamis as day 1.** With Thursday as residue $1$, residue $4$ is **Minggu** (Sunday).

**Working days only.** If lectures happen only Monday to Friday, each block of $5$ lecture days is one week and $60 = 12 \cdot 5$. The 60th lecture day is the fifth working day of the 12th week, which is **Jumat** (Friday) when the first lecture day is a Monday. This assumes no holidays and that the first lecture day is a working day.