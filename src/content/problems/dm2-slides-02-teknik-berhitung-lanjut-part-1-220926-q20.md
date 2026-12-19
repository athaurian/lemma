---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q20"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 20
question_label: "Slide 48"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 48)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example with the answers printed on the same slide. The deck prints no academic year, term, or point weights."
  - "Because the slide gives no related recurrence, its trial forms assume that s is not a characteristic root. The solution records the n^m factor for the general case."
---

## Problem

Bagaimana bentuk solusi partikulir dari fungsi-fungsi $f(n)$ berikut?

1. $f(n) = 5$
2. $f(n) = n^2$
3. $f(n) = n2^n$

## Hint

Match $f(n) = (b_tn^t + \cdots + b_0)s^n$ with the trial form $(p_tn^t + \cdots + p_0)s^n$, multiplied by $n^m$ when $s$ is a characteristic root of multiplicity $m$.

## Solution

1. $f(n) = 5$: here $s = 1$ and $t = 0$, so $x_n^{(p)} = p_0$.
2. $f(n) = n^2$: here $s = 1$ and $t = 2$, so $x_n^{(p)} = p_0 + p_1n + p_2n^2$.
3. $f(n) = n2^n$: here $s = 2$ and $t = 1$, so $x_n^{(p)} = 2^n(p_0 + p_1n)$.

The printed forms assume that $s$ is not a root of the characteristic equation of the related homogeneous recurrence. If it is a root of multiplicity $m$, multiply each form by $n^m$.