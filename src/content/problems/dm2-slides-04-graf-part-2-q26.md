---
id: "dm2-slides-04-graf-part-2-q26"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 26
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q26.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 53)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide prints that there is no Hamilton path and no Hamilton circuit, so the entry is checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Identifikasi semua lintasan Hamilton dan sirkuit Hamilton pada graf di bawah jika ada!

![Graf dengan lima verteks $a$ sampai $e$](/diagrams/dm2-slides-04-graf-part-2-q26-fig1.svg)

## Hint

Look at degrees 1 and at vertices that must be revisited.

## Solution

- **Tidak ada lintasan Hamilton:** vertex $e$ has to be passed twice. Removing $e$ splits the graph into the three pieces $\{a\}$, $\{d\}$ and $\{b, c\}$, so any path through all five vertices must enter and leave the middle vertex more than once.
- **Tidak ada sirkuit Hamilton:** vertices $a$ and $d$ have degree 1, so they could only be endpoints of a path, never part of a closed circuit.