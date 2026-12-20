---
id: "alin-uts-2024-q04"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 11-12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "$D[a,b]$ denotes the set of all functions differentiable on the closed interval $[a,b]$."
---

## Problem

Apakah $D[1,2]$ merupakan subruang dari $D[0,3]$? Jika bukan, berikan alasannya!

## Hint

A subspace of $V$ must first be a subset of $V$. Compare the domains on which the functions of $D[1,2]$ and $D[0,3]$ are defined.

## Solution

**No, $D[1,2]$ is not a subspace of $D[0,3]$.**

$D[1,2]$ is the set of all functions that are differentiable on the closed interval $[1,2]$, and $D[0,3]$ is the set of all functions differentiable on $[0,3]$.

A function in $D[1,2]$ only has to be defined and differentiable on $[1,2]$. It need not be defined, let alone differentiable, on the rest of $[0,3]$, namely on $[0,1)$ or on $(2,3]$. For example, $f(x) = \frac{1}{x - 1/2}$ is differentiable on $[1,2]$, but it is not defined at $x = 1/2 \in [0,3]$, so $f \notin D[0,3]$ while $f \in D[1,2]$.

Therefore $D[1,2] \not\subseteq D[0,3]$, and a set that is not a subset cannot be a subspace. (The functions of $D[0,3]$ restricted to $[1,2]$ do lie in $D[1,2]$, but not conversely.)