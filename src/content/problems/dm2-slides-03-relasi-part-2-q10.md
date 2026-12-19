---
id: "dm2-slides-03-relasi-part-2-q10"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi (Part 2)"
paper_slug: "dm2-slides-03-relasi-part-2"
question_number: 10
question_label: "Slide 21"
points: null
language: "id"
topics:
  - "relations"
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-03-relasi-part-2-q10.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 2.pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
---

## Problem

$A = \{1, 2, 3, 4, 5, 6, 7\}$

$R = \{(a, b) \mid a \equiv b \pmod{3}\}$

Kita dapat membentuk kelompok-kelompok berdasarkan keterlibatan anggota yang berelasi. Diperoleh partisi $P$ dari $A$ yaitu:

## Hint

Group the elements of $A$ by their remainder modulo 3.

## Solution

The class of an element is the set of elements of $A$ congruent to it modulo 3:

- remainder 0: $3 \equiv 6 \pmod{3}$, giving the class $\{3, 6\}$.
- remainder 1: $1 \equiv 4 \equiv 7 \pmod{3}$, giving the class $\{1, 4, 7\}$.
- remainder 2: $2 \equiv 5 \pmod{3}$, giving the class $\{2, 5\}$.

Therefore

$$P = \{\{1, 4, 7\}, \{2, 5\}, \{3, 6\}\}.$$
