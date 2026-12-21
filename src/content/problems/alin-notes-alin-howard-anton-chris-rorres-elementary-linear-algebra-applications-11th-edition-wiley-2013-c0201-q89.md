---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 89
question_label: "17"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q89.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 211)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) The functions
$$f_1(x) = x \quad \text{and} \quad f_2(x) = \cos x$$
are linearly independent in $F(-\infty, \infty)$ because neither function is a scalar multiple of the other. Confirm the linear independence using the Wronskian.

## Hint

Compute $W(x) = \begin{vmatrix} f_1 & f_2 \\ f_1' & f_2' \end{vmatrix}$ and find one point where it is nonzero.

## Solution

The Wronskian is
$$W(x) = \begin{vmatrix} x & \cos x \\ 1 & -\sin x \end{vmatrix} = -x\sin x - \cos x.$$
At $x = 0$, $W(0) = -1 \neq 0$, so $W$ is not identically zero. By Theorem 4.3.4, $f_1$ and $f_2$ are linearly independent.
