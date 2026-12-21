---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 13
question_label: "Hasil kali dalam berbobot: bobot positif"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

Pada hasil kali titik berbobot $\langle \mathbf{u}, \mathbf{v} \rangle = w_1u_1v_1 + w_2u_2v_2 + w_3u_3v_3$ di $R^3$, bobot harus berupa bilangan positif. (tunjukkan)

## Hint

Test the fourth axiom on a standard basis vector. A negative weight makes $\langle \mathbf{v}, \mathbf{v} \rangle$ negative, and a zero weight makes it zero for a nonzero vector.

## Solution

Suppose some weight is not positive.

- If $w_i < 0$, take $\mathbf{v} = \mathbf{e}_i$, the vector with a $1$ in position $i$ and $0$ elsewhere. Then $\langle \mathbf{v}, \mathbf{v} \rangle = w_i < 0$, which violates $\langle \mathbf{v}, \mathbf{v} \rangle \ge 0$.
- If $w_i = 0$, the same vector gives $\langle \mathbf{v}, \mathbf{v} \rangle = 0$ while $\mathbf{v} \neq \mathbf{0}$, which violates the condition that $\langle \mathbf{v}, \mathbf{v} \rangle = 0$ only for $\mathbf{v} = \mathbf{0}$.

So axiom 4 fails whenever a weight is negative or zero. For example, with $w = (3, 2, -5)$ and $\mathbf{v} = (0, 0, 1)$ we get $\langle \mathbf{v}, \mathbf{v} \rangle = -5$. Conversely, if every $w_i > 0$, then $\langle \mathbf{v}, \mathbf{v} \rangle = w_1v_1^2 + w_2v_2^2 + w_3v_3^2 \ge 0$ and equals $0$ only when $v_1 = v_2 = v_3 = 0$. Hence the weights must be positive, and positive weights are sufficient.
