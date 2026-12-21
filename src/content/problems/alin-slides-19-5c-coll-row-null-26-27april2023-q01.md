---
id: "alin-slides-19-5c-coll-row-null-26-27april2023-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (19_5c, 26-27 April 2023)"
paper_slug: "alin-slides-19-5c-coll-row-null-26-27april2023"
question_number: 1
question_label: "Contoh: {x} bebas/bergantung linear?"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-19-5c-coll-row-null-26-27april2023-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/19_5c Coll Row Null 26 27April2023.pdf (p. 5-6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example from the 19_5c deck. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

$\{x\}$ bebas/bergantung linear?

Bagaimana solusi $k\,\mathbf{v} = \mathbf{0}$?

a. $\{(1, 1)\}$

b. $\{x^{2}\}$

c. $\{(0, 0, 0)\}$

d. $\{0\}$

## Hint

For a set with a single vector, the equation $k\,\mathbf{v} = \mathbf{0}$ has only the solution $k = 0$ exactly when $\mathbf{v} \neq \mathbf{0}$. If $\mathbf{v} = \mathbf{0}$, any $k$ works.

## Solution

A one-vector set $\{\mathbf{v}\}$ is linearly dependent exactly when a nontrivial solution of $k\,\mathbf{v} = \mathbf{0}$ exists, meaning a $k \neq 0$ with $k\,\mathbf{v} = \mathbf{0}$. If $\mathbf{v} \neq \mathbf{0}$, only $k = 0$ works. If $\mathbf{v} = \mathbf{0}$, every $k$ works, in particular $k = 1$. Hence $\{\mathbf{v}\}$ is linearly independent if and only if $\mathbf{v} \neq \mathbf{0}$.

a. $\mathbf{v} = (1, 1) \neq (0, 0)$, so $k(1, 1) = (0, 0)$ forces $k = 0$: **bebas linear**.

b. $\mathbf{v} = x^{2}$ is not the zero polynomial, so $k\,x^{2} = 0$ forces $k = 0$: **bebas linear**.

c. $\mathbf{v} = (0, 0, 0) = \mathbf{0}$, and $1 \cdot (0, 0, 0) = (0, 0, 0)$ with $1 \neq 0$: **bergantung linear**.

d. $\mathbf{v} = 0$, and $1 \cdot 0 = 0$ with $1 \neq 0$: **bergantung linear**.

Parts c and d are instances of the general rule that any set containing the zero vector is linearly dependent.
