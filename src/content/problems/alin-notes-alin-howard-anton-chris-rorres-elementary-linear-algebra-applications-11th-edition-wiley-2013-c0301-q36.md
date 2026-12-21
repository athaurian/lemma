---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$ be an $n \times n$ matrix, and let $\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_n$ be linearly independent vectors in $\mathbb{R}^n$ expressed as $n \times 1$ matrices. What must be true about $A$ for $A\mathbf{v}_1, A\mathbf{v}_2, \ldots, A\mathbf{v}_n$ to be linearly independent?

## Hint

If $A$ is singular, some nonzero vector lies in its kernel, and that vector can be written as a combination of the $\mathbf{v}_i$.

## Solution

$A$ must be invertible.

First suppose $A$ is invertible and

$$c_1 A\mathbf{v}_1 + c_2 A\mathbf{v}_2 + \cdots + c_n A\mathbf{v}_n = \mathbf{0}.$$

Then

$$A(c_1 \mathbf{v}_1 + c_2 \mathbf{v}_2 + \cdots + c_n \mathbf{v}_n) = \mathbf{0}.$$

Since $A$ is invertible, its kernel is $\{\mathbf{0}\}$, so

$$c_1 \mathbf{v}_1 + c_2 \mathbf{v}_2 + \cdots + c_n \mathbf{v}_n = \mathbf{0}.$$

The $\mathbf{v}_i$ are linearly independent, so $c_1 = c_2 = \cdots = c_n = 0$. Hence the $A\mathbf{v}_i$ are linearly independent.

Conversely, suppose $A$ is not invertible. Then there is a nonzero vector $\mathbf{x}$ with $A\mathbf{x} = \mathbf{0}$. Since $\mathbf{v}_1, \ldots, \mathbf{v}_n$ are $n$ linearly independent vectors in $\mathbb{R}^n$, they form a basis, so

$$\mathbf{x} = c_1 \mathbf{v}_1 + \cdots + c_n \mathbf{v}_n$$

with some coefficient $c_i \ne 0$. Then

$$c_1 A\mathbf{v}_1 + \cdots + c_n A\mathbf{v}_n = A\mathbf{x} = \mathbf{0}$$

is a nontrivial linear relation among the $A\mathbf{v}_i$, so they are linearly dependent.

Therefore $A\mathbf{v}_1, \ldots, A\mathbf{v}_n$ are linearly independent exactly when $A$ is invertible.
