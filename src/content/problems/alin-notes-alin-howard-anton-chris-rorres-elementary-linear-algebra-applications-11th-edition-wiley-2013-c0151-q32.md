---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 156 / book p. 142)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

32. Prove parts (e)-(h) of Theorem 3.1.1.

## Hint

Prove each identity componentwise; for example the $i$th component of $k(\mathbf{u} + \mathbf{v})$ is $k(u_i + v_i) = k u_i + k v_i$.

## Solution

Let $\mathbf{u} = (u_1, \dots, u_n)$ and $\mathbf{v} = (v_1, \dots, v_n)$, and let $k, m$ be scalars.

(e) $k(\mathbf{u} + \mathbf{v}) = (k(u_1 + v_1), \dots, k(u_n + v_n)) = (k u_1 + k v_1, \dots, k u_n + k v_n) = k\mathbf{u} + k\mathbf{v}$.

(f) $(k + m)\mathbf{u} = ((k + m)u_1, \dots, (k + m)u_n) = (k u_1 + m u_1, \dots, k u_n + m u_n) = k\mathbf{u} + m\mathbf{u}$.

(g) $k(m\mathbf{u}) = k(m u_1, \dots, m u_n) = (k m u_1, \dots, k m u_n) = (km)\mathbf{u}$.

(h) $1\mathbf{u} = (1 \cdot u_1, \dots, 1 \cdot u_n) = (u_1, \dots, u_n) = \mathbf{u}$.

Each step uses the corresponding distributive or associative law for real numbers.
