---
id: "dm2-slides-drekuren-1-12-diktat-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 2
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Apakah barisan $(x_n)$ berikut merupakan solusi dari relasi rekurensi

$$x_n = 2x_{n-1} - x_{n-2} \quad \text{untuk } n \ge 2 \qquad (2)$$

bila

(a) $x_n = 3n$

(b) $x_n = 2^n$

(c) $x_n = 5$

## Hint

Substitute each candidate sequence into the left-hand side $2x_{n-1} - x_{n-2}$ and compare with $x_n$.

## Solution

(a) If $x_n = 3n$, then $x_{n-1} = 3(n-1)$ and $x_{n-2} = 3(n-2)$. Hence

$$2x_{n-1} - x_{n-2} = 2\cdot 3(n-1) - 3(n-2) = 6n - 6 - 3n + 6 = 3n = x_n,$$

so the relation (2) is satisfied for every $n \ge 2$ and $(x_n = 3n)$ is a solution.

(b) If $x_n = 2^n$, then $x_{n-1} = 2^{n-1}$ and $x_{n-2} = 2^{n-2}$. Hence

$$2x_{n-1} - x_{n-2} = 2\cdot 2^{n-1} - 2^{n-2} = 2^n - 2^{n-2} \ne 2^n = x_n$$

for $n \ge 2$, so the relation fails and $(x_n = 2^n)$ is not a solution.

(c) If $x_n = 5$, then $x_{n-1} = 5$ and $x_{n-2} = 5$. Hence

$$2x_{n-1} - x_{n-2} = 2\cdot 5 - 5 = 5 = x_n,$$

so $(x_n = 5)$ is a solution.
