---
id: "alin-ik22-lk-05-q08"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 8
question_label: "8"
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan ruang vektor $V$ dan subruang $W$,

a. $W^{\perp}$ adalah ....................

b. Apakah $W^{\perp} \cup W = V$?

c. $W^{\perp} \cap W = .........$

d. $V^{\perp} = ......$

e. $(V^{\perp})^{\perp} = ......$

## Hint

$W^{\perp}$ collects everything orthogonal to all of $W$. Test the union question in $\mathbb{R}^2$ with the axes, and use positive definiteness for the intersections.

## Solution

a. $W^{\perp} = \{v \in V : \langle v, w \rangle = 0 \text{ for every } w \in W\}$, the set of all vectors orthogonal to every vector of $W$. It is a subspace of $V$.

b. No. Take $V = \mathbb{R}^2$ and $W$ the $x$-axis. Then $W^{\perp}$ is the $y$-axis, and $(1,1)$ belongs to neither, so $W \cup W^{\perp} \neq V$. A union of two subspaces is a subspace only when one contains the other. What holds in general for finite-dimensional $V$ is $V = W \oplus W^{\perp}$.

c. $W^{\perp} \cap W = \{0\}$. If $v$ lies in both, it is orthogonal to itself, so $\langle v, v \rangle = 0$. Positive definiteness then forces $v = 0$.

d. $V^{\perp} = \{0\}$. If $v \in V^{\perp}$, then $v$ is orthogonal to every vector of $V$, in particular to itself, so $\langle v, v \rangle = 0$ and $v = 0$.

e. $(V^{\perp})^{\perp} = V$. Since $V^{\perp} = \{0\}$, everything in $V$ is orthogonal to it, and $\{0\}^{\perp} = V$.