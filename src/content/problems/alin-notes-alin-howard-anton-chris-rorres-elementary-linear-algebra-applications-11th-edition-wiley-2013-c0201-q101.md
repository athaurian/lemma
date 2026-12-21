---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 101
question_label: "29"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that if $\{\mathbf{v}_1, \mathbf{v}_2\}$ is linearly independent and $\mathbf{v}_3$ does not lie in $\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2\}$, then $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is linearly independent.

## Hint

This is the Plus/Minus Theorem (4.5.3a). Prove it directly: if $c_3 \neq 0$ in a dependence, solve for $\mathbf{v}_3$.

## Solution

Suppose
$$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}.$$
If $c_3 \neq 0$, then
$$\mathbf{v}_3 = -\frac{c_1}{c_3}\mathbf{v}_1 - \frac{c_2}{c_3}\mathbf{v}_2,$$
which puts $\mathbf{v}_3$ in $\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2\}$, contradicting the hypothesis. Hence $c_3 = 0$, and then
$$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 = \mathbf{0}.$$
The linear independence of $\{\mathbf{v}_1, \mathbf{v}_2\}$ gives $c_1 = c_2 = 0$. Hence all three coefficients are zero and the set is linearly independent.
