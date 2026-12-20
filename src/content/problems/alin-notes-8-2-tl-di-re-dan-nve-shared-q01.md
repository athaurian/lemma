---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 1
question_label: "Contoh 1b"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 1b: Transformasi identitas

Definisikan transformasi identitas dan buktikan bahwa transformasi identitas merupakan TL.

Catatan: domain dan kodomainnya sama, rumus fungsi $T(a) = a$ untuk setiap $a$ anggota $V$.

## Hint

The identity map returns every vector unchanged. Prove it is linear by checking that it preserves vector addition and scalar multiplication.

## Solution

Let $V$ be a vector space and define $T: V \to V$ by $T(v) = v$ for every $v \in V$. This is the identity transformation.

For all $u, v \in V$ and every scalar $k$:

- Addition: $T(u + v) = u + v = T(u) + T(v)$.
- Scalar multiplication: $T(ku) = ku = kT(u)$.

Both defining conditions are satisfied, so the identity transformation is linear. It also satisfies $T(0) = 0$. The argument does not depend on the vector space $V$.
