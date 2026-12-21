---
id: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-materi-ajar-7-1-nilai-dan-vektor-eigen-konsep-dasar"
question_number: 18
question_label: "10"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 7_1 Nilai dan Vektor Eigen Konsep Dasar.pdf (p. 40)"
rubric_files: []
has_diagram: false
---

## Problem

10. Tunjukkan bahwa: jika $v$ vektor eigen yang bersesuaian dengan $\lambda$ maka $kv$ ($k$ tidak nol) juga vektor eigen yang bersesuaian dengan $\lambda$

## Hint

Use $A(kv) = k(Av)$ and remember that $kv \neq 0$ when $k \neq 0$ and $v \neq 0$.

## Solution

Let $v \neq 0$ with $Av = \lambda v$ and let $k \neq 0$. Then

$$A(kv) = kAv = k(\lambda v) = \lambda(kv).$$

Also $kv \neq 0$, because a nonzero scalar times a nonzero vector is nonzero.

So $kv$ is an eigenvector of $A$ with the same eigenvalue $\lambda$.
