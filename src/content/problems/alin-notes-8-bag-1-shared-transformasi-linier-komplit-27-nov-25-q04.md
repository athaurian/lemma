---
id: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Transformasi Linier"
paper_slug: "alin-notes-8-bag-1-shared-transformasi-linier-komplit-27-nov-25"
question_number: 4
question_label: "Transformasi identitas"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8 bag 1 shared Transformasi Linier komplit 27 Nov 25.pdf (p. 17)"
rubric_files: []
has_diagram: false
---
## Problem

Definisikan transformasi dan tunjukkan transformasi identitas merupakan TL.

## Hint

The identity map sends every vector to itself. Check the two defining properties of a linear transformation, remembering that its domain and codomain are the same space.

## Solution

Let $V$ be a vector space. The identity transformation is

$$I: V \to V, \qquad I(v) = v \quad \text{for every } v \in V.$$

Its domain and codomain are the same space, and every vector is mapped to itself.

Take $u, v \in V$ and a scalar $k$. Then

$$I(u + v) = u + v = I(u) + I(v),$$

and

$$I(kv) = kv = kI(v).$$

Both defining properties are satisfied, so the identity transformation is a linear transformation. When $V = \mathbb{R}^n$, its standard matrix is the $n \times n$ identity matrix $I_n$.
