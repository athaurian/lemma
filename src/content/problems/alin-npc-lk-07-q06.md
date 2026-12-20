---
id: "alin-npc-lk-07-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-07"
question_number: 6
question_label: "6"
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK7 (tidak wajib dikumpulkan)/LK07_TL_Des2025.pdf (p. 7)"
has_diagram: false
---

## Problem

6. Jika $T: \mathbb{R}^{n} \to \mathbb{R}^{m}$ didefinisikan $T(\boldsymbol{x}) = A\boldsymbol{x} + \boldsymbol{b}$ , bagaimana syarat yang harus dipenuhi A dan $\boldsymbol{b}$ agar T adalah transformasi linear?

## Hint

A linear transformation must send the zero vector to the zero vector. Evaluate $T(\mathbf{0})$ and see what that forces, then check the converse.

## Solution

Every linear transformation satisfies $T(\mathbf{0}) = \mathbf{0}$. Here
$$T(\mathbf{0}) = A\mathbf{0} + \boldsymbol{b} = \boldsymbol{b},$$
so necessarily $\boldsymbol{b} = \mathbf{0}$.

Conversely, if $\boldsymbol{b} = \mathbf{0}$ then $T(\boldsymbol{x}) = A\boldsymbol{x}$ is linear for any $m \times n$ matrix $A$, since
$$T(\boldsymbol{x}+\boldsymbol{y}) = A(\boldsymbol{x}+\boldsymbol{y}) = A\boldsymbol{x}+A\boldsymbol{y} = T(\boldsymbol{x})+T(\boldsymbol{y}), \qquad T(\alpha\boldsymbol{x}) = A(\alpha\boldsymbol{x}) = \alpha A\boldsymbol{x} = \alpha T(\boldsymbol{x}).$$

Therefore $T(\boldsymbol{x}) = A\boldsymbol{x}+\boldsymbol{b}$ is a linear transformation if and only if $\boldsymbol{b} = \mathbf{0}$ (with no restriction on $A$ beyond $A \in \mathbb{R}^{m\times n}$). If $\boldsymbol{b} \neq \mathbf{0}$, $T$ is an affine transformation, not linear.