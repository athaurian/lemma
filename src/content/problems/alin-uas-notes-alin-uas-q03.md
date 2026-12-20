---
id: "alin-uas-notes-alin-uas-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 3
question_label: "Latihan (1)"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $V$ adalah ruang hasil kali dalam. Tentukan komplemen ortogonal dari $\{0\}$.

## Hint

Use $\langle v, 0 \rangle = 0$ for every $v \in V$ and the definition $S^{\perp} = \{v \in V : \langle v, s \rangle = 0 \text{ for all } s \in S\}$.

## Solution

By definition,
$$\{0\}^{\perp} = \{v \in V : \langle v, 0 \rangle = 0\}.$$
For any $v \in V$, additivity in the second argument gives
$$\langle v, 0 \rangle = \langle v, 0 + 0 \rangle = \langle v, 0 \rangle + \langle v, 0 \rangle,$$
so $\langle v, 0 \rangle = 0$. Hence every $v \in V$ belongs to $\{0\}^{\perp}$, and since $\{0\}^{\perp} \subseteq V$ by definition,
$$\{0\}^{\perp} = V.$$
In particular, $\{0\}$ and $V$ are orthogonal complements of each other, matching the property $V^{\perp} = \{0\}$ (for a finite-dimensional $V$).