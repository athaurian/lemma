---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 15
question_label: "Basis subruang"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 29)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Page 29 is a photographed slide; the subscript on C is small and is read as [1, 2]."
---

## Problem

Basis subruang

$W = \{a \sin x + b \cos x \mid a, b \in \mathbb{R}\}$ subruang $C_{[1,2]}$

Tentukan basis $W$

## Hint

$W$ is already written as the span of two functions. For them to be a basis, they must also be linearly independent.

## Solution

By definition $W = \operatorname{Span}\{\sin x, \cos x\}$, so $\{\sin x, \cos x\}$ spans $W$. It remains to check independence.

Suppose $a \sin x + b \cos x = 0$ for all $x \in [1,2]$. Evaluating at $x = 1$ and $x = 2$ gives

$$\begin{aligned} a \sin 1 + b \cos 1 &= 0 \\ a \sin 2 + b \cos 2 &= 0 \end{aligned}$$

The determinant of this system is

$$\sin 1 \cos 2 - \cos 1 \sin 2 = \sin(1 - 2) = -\sin 1 \ne 0,$$

so $a = b = 0$. Hence $\{\sin x, \cos x\}$ is linearly independent, and it is a basis of $W$:

$$\text{Basis } W = \{\sin x, \cos x\}, \qquad \dim W = 2.$$
