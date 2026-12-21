---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 47
question_label: "47"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 368 / book p. 354)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that Formula (5) defines an inner product on $R^n$.

Formula (5) is $\langle \mathbf{u}, \mathbf{v} \rangle = A\mathbf{u} \cdot A\mathbf{v}$, where $A$ is an invertible $n \times n$ matrix and $\cdot$ is the Euclidean inner product on $R^n$.

## Hint

Check the four axioms, using that $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}$ and $A(k\mathbf{u}) = kA\mathbf{u}$. For Axiom 4, note that $A\mathbf{v} = \mathbf{0}$ implies $\mathbf{v} = \mathbf{0}$ because $A$ is invertible.

## Solution

Write $\langle \mathbf{u}, \mathbf{v} \rangle = A\mathbf{u} \cdot A\mathbf{v}$.

Axiom 1: $\langle \mathbf{u}, \mathbf{v} \rangle = A\mathbf{u} \cdot A\mathbf{v} = A\mathbf{v} \cdot A\mathbf{u} = \langle \mathbf{v}, \mathbf{u} \rangle$, since the dot product is symmetric.

Axiom 2:
$$\langle \mathbf{u} + \mathbf{v}, \mathbf{w} \rangle = A(\mathbf{u} + \mathbf{v}) \cdot A\mathbf{w} = (A\mathbf{u} + A\mathbf{v}) \cdot A\mathbf{w} = A\mathbf{u} \cdot A\mathbf{w} + A\mathbf{v} \cdot A\mathbf{w} = \langle \mathbf{u}, \mathbf{w} \rangle + \langle \mathbf{v}, \mathbf{w} \rangle.$$

Axiom 3:
$$\langle k\mathbf{u}, \mathbf{v} \rangle = A(k\mathbf{u}) \cdot A\mathbf{v} = (kA\mathbf{u}) \cdot A\mathbf{v} = k(A\mathbf{u} \cdot A\mathbf{v}) = k\langle \mathbf{u}, \mathbf{v} \rangle.$$

Axiom 4: $\langle \mathbf{v}, \mathbf{v} \rangle = A\mathbf{v} \cdot A\mathbf{v} = \|A\mathbf{v}\|^2 \ge 0$, and it is zero if and only if $A\mathbf{v} = \mathbf{0}$. Since $A$ is invertible, $A\mathbf{v} = \mathbf{0}$ if and only if $\mathbf{v} = \mathbf{0}$.

All four axioms hold, so Formula (5) defines an inner product on $R^n$.
