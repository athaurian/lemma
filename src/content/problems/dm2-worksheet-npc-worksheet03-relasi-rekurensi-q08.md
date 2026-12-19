---
id: "dm2-worksheet-npc-worksheet03-relasi-rekurensi-q08"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 03 - Matematika Diskrit 2: Teknik Berhitung Lanjut (Relasi Rekurensi)"
paper_slug: "dm2-worksheet-npc-worksheet03-relasi-rekurensi"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet03-relasi-rekurensi-q08.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/Worksheet03 - Relasi Rekurensi.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The worksheet header prints 2018/2019 Term 1, which is the odd semester. The worksheet prints no point weights, and points is null."
  - "The closed form was checked against the recurrence and the initial conditions with SymPy."
---

## Problem

Carilah solusi eksplisit dari relasi rekurensi $x_n = 4x_{n-1} - 3x_{n-2} + 4n$ dengan syarat awal $x_0 = 1, x_1 = 2$.

## Hint

Solve the homogeneous part first. Because $r = 1$ is a root and the forcing term is linear in $n$, the particular solution requires an extra factor $n$.

## Solution

The homogeneous equation is $x_n - 4x_{n-1} + 3x_{n-2} = 0$, with characteristic equation
$$r^2 - 4r + 3 = (r-1)(r-3) = 0,$$
so $x_n^{(h)} = A + B\cdot 3^n$.

For the non-homogeneous part $4n$, since $r = 1$ is a root, try $x_n^{(p)} = n(\alpha n + \beta) = \alpha n^2 + \beta n$. Substituting into $x_n - 4x_{n-1} + 3x_{n-2} = 4n$:
$$\alpha n^2 + \beta n - 4(\alpha(n-1)^2 + \beta(n-1)) + 3(\alpha(n-2)^2 + \beta(n-2)) = 4n.$$
The quadratic terms cancel, and comparing coefficients gives
$$-4\alpha n + (8\alpha - 2\beta) = 4n,$$
so $\alpha = -1$ and $\beta = -4$. Hence $x_n^{(p)} = -n^2 - 4n$ and
$$x_n = A + B\cdot 3^n - n^2 - 4n.$$
From $x_0 = 1$ we get $A + B = 1$, and from $x_1 = 2$ we get $A + 3B - 5 = 2$, which means $A + 3B = 7$. Subtracting gives $2B = 6$. Hence $B = 3$ and $A = -2$. Therefore
$$\boxed{x_n = 3^{n+1} - n^2 - 4n - 2}.$$
Check: $x_0 = 1$, $x_1 = 2$, and $x_2 = 13 = 4\cdot 2 - 3\cdot 1 + 8$.