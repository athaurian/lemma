---
id: "alin-uts-2024-q11"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 11
question_label: "11"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 26-34)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Buktikan bahwa Ruang Baris, Ruang Kolom, dan Ruang Null adalah subruang!

## Hint

Show the three subspace conditions: the set is nonempty (it contains the zero vector), it is closed under addition, and it is closed under scalar multiplication. For the row and column spaces, use that they are spans.

## Solution

Let $A$ be an $m \times n$ matrix with rows $\mathbf{r}_1, \ldots, \mathbf{r}_m$ and columns $\mathbf{c}_1, \ldots, \mathbf{c}_n$.

**Row space.** $\operatorname{Row}(A) = \operatorname{span}\{\mathbf{r}_1, \ldots, \mathbf{r}_m\} \subseteq \mathbb{R}^n$. A span is always a subspace:

- $0 = 0\mathbf{r}_1 + \cdots + 0\mathbf{r}_m \in \operatorname{Row}(A)$.
- If $\mathbf{u} = \sum a_i \mathbf{r}_i$ and $\mathbf{v} = \sum b_i \mathbf{r}_i$, then $\mathbf{u} + \mathbf{v} = \sum (a_i + b_i)\mathbf{r}_i \in \operatorname{Row}(A)$.
- If $\mathbf{u} = \sum a_i \mathbf{r}_i$ and $k \in \mathbb{R}$, then $k\mathbf{u} = \sum (k a_i)\mathbf{r}_i \in \operatorname{Row}(A)$.

**Column space.** $\operatorname{Col}(A) = \operatorname{span}\{\mathbf{c}_1, \ldots, \mathbf{c}_n\} \subseteq \mathbb{R}^m$. The same three arguments apply:

- $0 \in \operatorname{Col}(A)$.
- If $\mathbf{u}, \mathbf{v} \in \operatorname{Col}(A)$, then $\mathbf{u} + \mathbf{v} \in \operatorname{Col}(A)$.
- If $\mathbf{u} \in \operatorname{Col}(A)$ and $k \in \mathbb{R}$, then $k\mathbf{u} \in \operatorname{Col}(A)$.

**Null space.** $\operatorname{Null}(A) = \{\mathbf{x} \in \mathbb{R}^n : A\mathbf{x} = 0\}$.

- $A\mathbf{0} = \mathbf{0}$, so $\mathbf{0} \in \operatorname{Null}(A)$.
- If $A\mathbf{x} = 0$ and $A\mathbf{y} = 0$, then $A(\mathbf{x} + \mathbf{y}) = A\mathbf{x} + A\mathbf{y} = 0$, so $\mathbf{x} + \mathbf{y} \in \operatorname{Null}(A)$.
- If $A\mathbf{x} = 0$ and $k \in \mathbb{R}$, then $A(k\mathbf{x}) = kA\mathbf{x} = 0$, so $k\mathbf{x} \in \operatorname{Null}(A)$.

All three sets contain the zero vector and are closed under addition and scalar multiplication, hence each is a subspace.