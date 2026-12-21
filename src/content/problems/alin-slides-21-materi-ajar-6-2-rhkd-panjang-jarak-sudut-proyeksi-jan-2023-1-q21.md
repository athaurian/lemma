---
id: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Panjang, Jarak, Sudut, Proyeksi (Materi Ajar 6_2, Jan 2023)"
paper_slug: "alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1"
question_number: 21
question_label: "Latihan 3.3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-21-materi-ajar-6-2-rhkd-panjang-jarak-sudut-proyeksi-jan-2023-1-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/21_Materi Ajar 6_2 RHKD Panjang Jarak Sudut Proyeksi Jan 2023 (1).pdf (p. 39)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints short answers for all four items. They are quoted in the solution after the derivation."
  - "Lecture slide exercise from the Panjang, Jarak, Sudut, Proyeksi deck. No official rubric exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 3.3

1\. Jika $V$ adalah ruang hasil kali dalam. Tentukan komplemen ortogonal dari $\{0\}$.

2\. Jika $V$ ruang hasil kali dalam, dan $W$ adalah subruang dari $V$. Jika $W = W^{\perp}$. Apa kesimpulan Anda?

3\. $W$ adalah garis $y = -x$ pada sistem koordinat bidang $R^2$. Tentukan $W^{\perp}$.

4\. Jika $W$ adalah bidang-yz pada sistem koordinat ruang $R^3$. Tentukan $W^{\perp}$.

## Hint

$\mathbf{v} \in W^{\perp}$ means $\langle \mathbf{v}, \mathbf{w} \rangle = 0$ for every $\mathbf{w} \in W$. In item 2 take $\mathbf{w} \in W = W^{\perp}$ and use positive definiteness.

## Solution

1. Every vector is orthogonal to $\mathbf{0}$, so $\{0\}^{\perp} = V$. (Printed answer: $V$.)
2. If $\mathbf{w} \in W = W^{\perp}$ then $\langle \mathbf{w}, \mathbf{w} \rangle = 0$, hence $\mathbf{w} = \mathbf{0}$. So $W = \{0\}$ and $W^{\perp} = V$. Since $W = W^{\perp}$ this forces $V = \{0\}$. (Printed answer: $V = \{0\}$.)
3. A vector $(a,b)$ is orthogonal to every $(t,-t)$ on the line $y = -x$ exactly when $at - bt = 0$ for all $t$, that is $a = b$. This is the line $y = x$. (Printed answer: garis $y = x$.)
4. The $yz$-plane is $W = \{(0,b,c)\}$. A vector $(x,y,z)$ is orthogonal to every $(0,b,c)$ exactly when $by + cz = 0$ for all $b, c$, which gives $y = z = 0$. This is the $x$-axis. (Printed answer: sumbu-$x$.)
