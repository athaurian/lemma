---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q96"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 46
question_label: "46"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 368 / book p. 354)"
rubric_files: []
has_diagram: false
---

## Problem

The definition of a complex vector space was given in the first margin note in Section 4.1. The definition of a complex inner product on a complex vector space $V$ is identical to that in Definition 1 except that scalars are allowed to be complex numbers, and Axiom 1 is replaced by $\langle \mathbf{u}, \mathbf{v} \rangle = \overline{\langle \mathbf{v}, \mathbf{u} \rangle}$. The remaining axioms are unchanged. A complex vector space with a complex inner product is called a complex inner product space. Prove that if $V$ is a complex inner product space, then $\langle \mathbf{u}, k\mathbf{v} \rangle = \overline{k}\langle \mathbf{u}, \mathbf{v} \rangle$.

## Hint

Apply the conjugate-symmetry axiom $\langle \mathbf{u}, \mathbf{v} \rangle = \overline{\langle \mathbf{v}, \mathbf{u} \rangle}$ to both sides, then use linearity in the first argument and the properties of complex conjugation.

## Solution

By the modified Axiom 1,

$$\langle \mathbf{u}, k\mathbf{v} \rangle = \overline{\langle k\mathbf{v}, \mathbf{u} \rangle}.$$

By Axiom 3 (linearity in the first argument), $\langle k\mathbf{v}, \mathbf{u} \rangle = k\langle \mathbf{v}, \mathbf{u} \rangle$, so

$$\langle \mathbf{u}, k\mathbf{v} \rangle = \overline{k\langle \mathbf{v}, \mathbf{u} \rangle} = \overline{k}\,\overline{\langle \mathbf{v}, \mathbf{u} \rangle}.$$

Applying the modified Axiom 1 again, $\overline{\langle \mathbf{v}, \mathbf{u} \rangle} = \langle \mathbf{u}, \mathbf{v} \rangle$, hence

$$\langle \mathbf{u}, k\mathbf{v} \rangle = \overline{k}\langle \mathbf{u}, \mathbf{v} \rangle.$$
