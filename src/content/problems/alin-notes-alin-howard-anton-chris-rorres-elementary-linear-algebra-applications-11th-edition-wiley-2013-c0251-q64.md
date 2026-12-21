---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.8 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 64
question_label: "4.8 Exercise 33"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 272 / book p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove: If a vector $\mathbf{v}$ in $\mathbb{R}^n$ is orthogonal to each vector in a basis for a subspace $W$ of $\mathbb{R}^n$, then $\mathbf{v}$ is orthogonal to every vector in $W$.

## Hint

Every vector of $W$ is a linear combination of the basis vectors, and the dot product is linear in each factor.

## Solution

Let $\{\mathbf{b}_1, \ldots, \mathbf{b}_k\}$ be a basis for $W$ with $\mathbf{v} \cdot \mathbf{b}_i = 0$ for every $i$. Any $\mathbf{w} \in W$ can be written as $\mathbf{w} = c_1\mathbf{b}_1 + \cdots + c_k\mathbf{b}_k$. Then

$$\mathbf{v} \cdot \mathbf{w} = c_1(\mathbf{v} \cdot \mathbf{b}_1) + \cdots + c_k(\mathbf{v} \cdot \mathbf{b}_k) = 0.$$

Hence $\mathbf{v}$ is orthogonal to every vector in $W$. $\blacksquare$
