---
id: "dm2-worksheet-npc-worksheet03-relasi-rekurensi-q06"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 03 - Matematika Diskrit 2: Teknik Berhitung Lanjut (Relasi Rekurensi)"
paper_slug: "dm2-worksheet-npc-worksheet03-relasi-rekurensi"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet03-relasi-rekurensi-q06.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/Worksheet03 - Relasi Rekurensi.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The worksheet header prints 2018/2019 Term 1, which is the odd semester. The worksheet prints no point weights, and points is null."
  - "The second proposed formula matches the initial conditions but not the recurrence. Both facts are shown in the solution."
---

## Problem

Apakah $x_n = 8^n$ merupakan solusi dari relasi rekurensi $x_n = 16x_{n-1} - 64x_{n-2}$? Jelaskan!

Apakah $x_n = \frac{1}{2}((4+\sqrt{2})^n + (4-\sqrt{2})^n)$ merupakan solusi dari relasi rekurensi $x_n = 8x_{n-1} - 16x_{n-2}$ dengan syarat awal $x_0 = 1$ dan $x_1 = 4$? Jelaskan!

Apakah relasi rekurensi memiliki solusi yang unik?

## Hint

Substitute the proposed formula into both sides and simplify. Matching the two initial conditions is necessary but not sufficient.

## Solution

(i) Yes. Substituting $x_n = 8^n$:
$$16\cdot 8^{n-1} - 64\cdot 8^{n-2} = 2\cdot 8^n - 8^n = 8^n.$$
The characteristic equation is $r^2 - 16r + 64 = (r-8)^2 = 0$, so $8^n$ and $n8^n$ are both solutions.

(ii) No. The formula does match the initial conditions:
$$x_0 = \frac{1}{2}(1+1) = 1, \qquad x_1 = \frac{1}{2}((4+\sqrt{2}) + (4-\sqrt{2})) = 4.$$
But it fails the recurrence. The recurrence with $x_0 = 1$ and $x_1 = 4$ gives $x_2 = 8\cdot 4 - 16\cdot 1 = 16$, while the formula gives
$$x_2 = \frac{1}{2}\left((4+\sqrt{2})^2 + (4-\sqrt{2})^2\right) = 18.$$
The reason is that $4+\sqrt{2}$ and $4-\sqrt{2}$ are roots of $r^2 - 8r + 14 = 0$, so the formula solves $x_n = 8x_{n-1} - 14x_{n-2}$, not $x_n = 8x_{n-1} - 16x_{n-2}$.

(iii) A recurrence relation alone does not determine a unique sequence, because each choice of $x_0$ and $x_1$ gives a different solution. Once the two initial conditions are fixed, the solution is unique, since each $x_n$ is computed from the two preceding values. For (ii) the unique solution is $x_n = 4^n$, because $(r-4)^2 = 0$ gives $x_n = (A + Bn)4^n$, and $x_0 = 1$, $x_1 = 4$ force $A = 1$, $B = 0$.