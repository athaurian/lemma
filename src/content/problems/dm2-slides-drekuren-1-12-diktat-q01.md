---
id: "dm2-slides-drekuren-1-12-diktat-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 1
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Misalkan barisan $(x_n)$ memenuhi relasi rekurensi

$$x_n = x_{n-1} - x_{n-2} \quad \text{untuk } n \ge 2 \qquad (1)$$

dengan $x_0 = 3$ dan $x_1 = 5$. Berapakah $x_2$ dan $x_5$?

## Hint

Apply the recurrence one step at a time from the two initial values, or express $x_5$ in terms of $x_0$ and $x_1$ first.

## Solution

From (1) with $n = 2$,

$$x_2 = x_1 - x_0 = 5 - 3 = 2.$$

Continuing the recurrence,

$$x_3 = x_2 - x_1 = 2 - 5 = -3,$$
$$x_4 = x_3 - x_2 = -3 - 2 = -5,$$
$$x_5 = x_4 - x_3 = -5 - (-3) = -2.$$

So $x_2 = 2$ and $x_5 = -2$.

The value $x_5$ can also be obtained without listing the intermediate terms, by pushing the recurrence down to the initial values:

$$x_5 = x_4 - x_3 = (x_3 - x_2) - (x_2 - x_1) = x_3 - 2x_2 + x_1 = (x_2 - x_1) - 2x_2 + x_1 = -x_2 = -(x_1 - x_0) = -2.$$
