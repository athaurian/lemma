---
id: "dm2-slides-03-relasi-part-1-q03"
course: "dm2"
academic_year: "2020/2021"
term: "Even"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 03 Relasi (Part 1)"
paper_slug: "dm2-slides-03-relasi-part-1"
question_number: 3
question_label: "Slide 13"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-03-relasi-part-1-q03.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 1.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example spanning slides 13-15. The deck prints no point weights."
---

## Problem

Misalkan terdapat himpunan $A = \{1,2\}$ dan $B = \{a,b\}$, buatlah semua relasi yang mungkin dari $A$ ke $B$.

## Hint

A relation from $A$ to $B$ is any subset of $A \times B$. Count the elements of $A \times B$ first, then count its subsets.

## Solution

$$A \times B = \{(1,a),(1,b),(2,a),(2,b)\}$$

This set has 4 elements, and every subset of $A \times B$ is a relation from $A$ to $B$, so $A \times B$ has $2^4 = 16$ subsets. The slides list the 16 relations as:

| Relation | Elements |
| --- | --- |
| $\rho_1$ | $\varnothing$ |
| $\rho_2$ | $\{(1,a)\}$ |
| $\rho_3$ | $\{(1,b)\}$ |
| $\rho_4$ | $\{(2,a)\}$ |
| $\rho_5$ | $\{(2,b)\}$ |
| $\rho_6$ | $\{(1,a),(1,b)\}$ |
| $\rho_7$ | $\{(1,a),(2,a)\}$ |
| $\rho_8$ | $\{(1,a),(2,b)\}$ |
| $\rho_9$ | $\{(1,b),(2,a)\}$ |
| $\rho_{10}$ | $\{(1,b),(2,b)\}$ |
| $\rho_{11}$ | $\{(2,a),(2,b)\}$ |
| $\rho_{12}$ | $\{(1,a),(1,b),(2,a)\}$ |
| $\rho_{13}$ | $\{(1,a),(1,b),(2,b)\}$ |
| $\rho_{14}$ | $\{(1,a),(2,a),(2,b)\}$ |
| $\rho_{15}$ | $\{(1,b),(2,a),(2,b)\}$ |
| $\rho_{16}$ | $\{(1,a),(1,b),(2,a),(2,b)\}$ |
