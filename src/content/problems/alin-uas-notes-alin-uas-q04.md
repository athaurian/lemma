---
id: "alin-uas-notes-alin-uas-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 4
question_label: "Latihan (2)"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $V$ ruang hasil kali dalam, dan $W$ adalah subruang dari $V$. Jika $W = W^{\perp}$. Apa kesimpulan Anda?

## Hint

Take $w \in W = W^{\perp}$ and use that $w$ is orthogonal to itself. The positive-definiteness axiom then forces $w = 0$.

## Solution

The conclusion is $W = \{0\}$.

Indeed, let $w \in W$. Since $W = W^{\perp}$, we have $w \in W^{\perp}$, which means $w$ is orthogonal to every vector of $W$, in particular to itself:
$$\langle w, w \rangle = 0.$$
By the positive-definiteness axiom, $\langle v, v \rangle \ge 0$ with equality only for $v = 0$, this forces $w = 0$. Hence $W \subseteq \{0\}$.

Since $0$ lies in every subspace, $\{0\} \subseteq W$, so $W = \{0\}$.

The converse direction also pins down $V$: if $W = \{0\}$ then $W^{\perp} = V$, so $W = W^{\perp}$ can happen only when $V = \{0\}$. The answer to the question is $W = \{0\}$.