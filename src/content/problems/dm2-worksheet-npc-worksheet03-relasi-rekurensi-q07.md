---
id: "dm2-worksheet-npc-worksheet03-relasi-rekurensi-q07"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 03 - Matematika Diskrit 2: Teknik Berhitung Lanjut (Relasi Rekurensi)"
paper_slug: "dm2-worksheet-npc-worksheet03-relasi-rekurensi"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet03-relasi-rekurensi-q07.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/Worksheet03 - Relasi Rekurensi.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The worksheet header prints 2018/2019 Term 1, which is the odd semester. The worksheet prints no point weights, and points is null."
  - "The closed form was checked against the recurrence and the initial conditions with SymPy."
---

## Problem

Carilah solusi eksplisit dari relasi rekurensi $x_n = 2x_{n-1} + 5x_{n-2} - 6x_{n-3}$, dengan syarat awal $x_0 = 7$, $x_1 = -4$, dan $x_2 = 8$.

## Hint

Solve the characteristic equation, then use the three initial conditions to fix the three constants.

## Solution

Rewrite as $x_n - 2x_{n-1} - 5x_{n-2} + 6x_{n-3} = 0$. The characteristic equation is
$$r^3 - 2r^2 - 5r + 6 = 0.$$
Since $r = 1$ is a root ($1 - 2 - 5 + 6 = 0$), factor:
$$r^3 - 2r^2 - 5r + 6 = (r-1)(r^2 - r - 6) = (r-1)(r-3)(r+2).$$
The roots $1, 3, -2$ are distinct, so
$$x_n = A + B\cdot 3^n + C\cdot (-2)^n.$$
The initial conditions give
$$A + B + C = 7, \qquad A + 3B - 2C = -4, \qquad A + 9B + 4C = 8.$$
Subtracting the first equation from the other two gives $2B - 3C = -11$ and $8B + 3C = 1$. Adding them gives $10B = -10$, so $B = -1$, then $C = 3$ and $A = 5$. Hence
$$\boxed{x_n = 5 - 3^n + 3(-2)^n}.$$
Check: $x_0 = 5 - 1 + 3 = 7$, $x_1 = 5 - 3 - 6 = -4$, $x_2 = 5 - 9 + 12 = 8$, and $x_3 = 5 - 27 - 24 = -46 = 2\cdot 8 + 5\cdot(-4) - 6\cdot 7$.