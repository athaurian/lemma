---
id: "alin-uts-2024-q10"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 10
question_label: "10"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 24-25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "$C[a,b]$ denotes the set of all functions continuous on the closed interval $[a,b]$."
---

## Problem

Apakah $C[1,2]$ subruang dari $C[0,3]$? Jika bukan, berikan alasannya!

## Hint

A subspace must first be a subset. Compare the intervals on which the functions of the two sets are required to be defined.

## Solution

**No, $C[1,2]$ is not a subspace of $C[0,3]$.**

$C[1,2]$ is the set of all functions continuous on the closed interval $[1,2]$, while $C[0,3]$ is the set of all functions continuous on $[0,3]$.

A function in $C[1,2]$ is only required to be defined and continuous on $[1,2]$. It need not be defined on $[0,1)$ or on $(2,3]$. For example, $f(x) = \frac{1}{x - 1/2}$ is continuous on $[1,2]$, but it is not defined at $x = 1/2 \in [0,3]$, so $f \in C[1,2]$ while $f \notin C[0,3]$.

Hence $C[1,2] \not\subseteq C[0,3]$, and a set that is not a subset cannot be a subspace. (Every function in $C[0,3]$ restricted to $[1,2]$ is in $C[1,2]$, but not conversely.)