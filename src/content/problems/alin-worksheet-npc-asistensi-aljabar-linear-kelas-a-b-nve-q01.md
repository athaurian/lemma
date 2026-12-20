---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q01"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-5 (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve"
question_number: 1
question_label: "01"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
rubric_files: []
has_diagram: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (NVE).pdf (p. 6)"
---

## Problem

Vektor eigen adalah vektor $v$ sedemikian hingga $Av = kv$ untuk $k$ skalar.

## Hint

Recall Definition 7.1 of an eigenvector. The zero vector satisfies $Av = kv$ for every $k$, so one condition on $v$ is missing here.

## Solution

**Salah** (false). The statement omits the requirement that $v$ is not the zero vector.

By Definition 7.1, for an $n \times n$ matrix $A$, a nonzero vector $v \in \mathbb{R}^n$ is an eigenvector of $A$ when $Av = \lambda v$ for a scalar $\lambda$. The scalar $\lambda$ is the eigenvalue, and $k$ in the statement plays exactly that role. The zero vector satisfies $A\mathbf{0} = \mathbf{0} = k\mathbf{0}$ for every scalar $k$, yet $\mathbf{0}$ is not an eigenvector. Hence the statement as printed is false: the correct definition reads "$Av = kv$ for a scalar $k$ and $v \neq \mathbf{0}$".
