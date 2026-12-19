---
id: "dm2-slides-drekuren-1-12-diktat-q20"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 20
question_label: "Contoh 21"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q20.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Tentukan sebuah solusi partikulir untuk relasi rekurensi berikut:

$$x_n - 5x_{n-1} + 6x_{n-2} = 2^n + n \quad \text{untuk } n \ge 2 \qquad (\ast)$$

## Hint

Split $f(n) = 2^n + n$ into two parts and find a particular solution for each. Since $2^n$ solves the homogeneous recurrence, its trial solution requires a factor $n$.

## Solution

Here $f(n) = f_1(n) + f_2(n)$ with

$$f_1(n) = 2^n, \qquad f_2(n) = n.$$

By the superposition theorem for particular solutions, $t_n = s_n + u_n$, where $s_n$ is a particular solution of

$$x_n - 5x_{n-1} + 6x_{n-2} = 2^n \quad \text{untuk } n \ge 2 \qquad (\ast\ast)$$

and $u_n$ is a particular solution of

$$x_n - 5x_{n-1} + 6x_{n-2} = n \quad \text{untuk } n \ge 2. \qquad (\ast\ast\ast)$$

To find $s_n$, first try

$$s_n = C_0\,2^n. \qquad (\#)$$

Substituting $(\#)$ into $(\ast\ast)$,

$$C_0\,2^n - 5C_0\,2^{n-1} + 6C_0\,2^{n-2} = 2^n,$$

which reduces to $0 = 2^n$. So $(\#)$ is not a particular solution of $(\ast\ast)$. Try

$$s_n = n\,C_0\,2^n. \qquad (\#\#)$$

Substituting $(\#\#)$ into $(\ast\ast)$,

$$n\,C_0\,2^n - 5(n-1)C_0\,2^{n-1} + 6(n-2)C_0\,2^{n-2} = 2^n,$$

which gives $C_0 = -2$. Hence

$$s_n = -2n\,2^n.$$

To find $u_n$, try

$$u_n = C_0 + C_1 n. \qquad (\#\#\#)$$

Substituting $(\#\#\#)$ into $(\ast\ast\ast)$,

$$(C_0 + C_1 n) - 5(C_0 + C_1(n-1)) + 6(C_0 + C_1(n-2)) = n,$$

which gives

$$2C_0 - 7C_1 = 0 \quad \text{and} \quad 2C_1 = 1,$$

so

$$C_0 = \frac{7}{4}, \qquad C_1 = \frac{1}{2},$$

and

$$u_n = \frac{7}{4} + \frac{1}{2}n.$$

Therefore a particular solution of $(\ast)$ is

$$t_n = -2n\,2^n + \frac{7}{4} + \frac{1}{2}n.$$
