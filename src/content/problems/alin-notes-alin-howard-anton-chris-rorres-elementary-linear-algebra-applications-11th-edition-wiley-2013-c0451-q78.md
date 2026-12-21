---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

12. Let $V$ be any vector space, and let $T : V \to V$ be defined by $T(\mathbf{v}) = 3\mathbf{v}$.
(a) What is the kernel of $T$?
(b) What is the range of $T$?

## Hint

In a vector space over the real numbers, $3\mathbf{v} = \mathbf{0}$ only when $\mathbf{v} = \mathbf{0}$.

## Solution

$T$ is linear, since $T(\mathbf{u} + \mathbf{v}) = 3(\mathbf{u} + \mathbf{v}) = 3\mathbf{u} + 3\mathbf{v} = T(\mathbf{u}) + T(\mathbf{v})$ and $T(c\mathbf{v}) = 3c\mathbf{v} = cT(\mathbf{v})$.

(a) $\ker(T) = \{\mathbf{v} : 3\mathbf{v} = \mathbf{0}\} = \{\mathbf{0}\}$.

(b) $R(T) = V$: every $\mathbf{w} \in V$ is $\mathbf{w} = T\left(\tfrac{1}{3}\mathbf{w}\right)$. So $T$ is both one-to-one and onto, an isomorphism of $V$ onto itself.
