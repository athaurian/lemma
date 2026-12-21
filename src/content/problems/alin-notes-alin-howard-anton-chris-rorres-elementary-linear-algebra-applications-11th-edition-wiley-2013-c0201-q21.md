---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files: []
has_diagram: false
---

## Problem

The argument that follows proves that if $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ are vectors in a vector space $V$ such that $\mathbf{u} + \mathbf{w} = \mathbf{v} + \mathbf{w}$, then $\mathbf{u} = \mathbf{v}$ (the cancellation law for vector addition). As illustrated, justify the steps by filling in the blanks.

$$
\begin{aligned}
\mathbf{u} + \mathbf{w} &= \mathbf{v} + \mathbf{w} && \text{Hypothesis} \\
(\mathbf{u} + \mathbf{w}) + (-\mathbf{w}) &= (\mathbf{v} + \mathbf{w}) + (-\mathbf{w}) && \text{Add } -\mathbf{w} \text{ to both sides.} \\
\mathbf{u} + [\mathbf{w} + (-\mathbf{w})] &= \mathbf{v} + [\mathbf{w} + (-\mathbf{w})] && \underline{\hspace{2cm}} \\
\mathbf{u} + \mathbf{0} &= \mathbf{v} + \mathbf{0} && \underline{\hspace{2cm}} \\
\mathbf{u} &= \mathbf{v} && \underline{\hspace{2cm}}
\end{aligned}
$$

## Hint

Name the axiom behind each step: associativity, additive inverse, additive identity.

## Solution

Filling the blanks:

$$
\begin{aligned}
\mathbf{u} + \mathbf{w} &= \mathbf{v} + \mathbf{w} && \text{Hypothesis} \\
(\mathbf{u} + \mathbf{w}) + (-\mathbf{w}) &= (\mathbf{v} + \mathbf{w}) + (-\mathbf{w}) && \text{Add } -\mathbf{w} \text{ to both sides.} \\
\mathbf{u} + [\mathbf{w} + (-\mathbf{w})] &= \mathbf{v} + [\mathbf{w} + (-\mathbf{w})] && \text{Axiom 3 (associativity of addition)} \\
\mathbf{u} + \mathbf{0} &= \mathbf{v} + \mathbf{0} && \text{Axiom 5 } (\mathbf{w} + (-\mathbf{w}) = \mathbf{0}) \\
\mathbf{u} &= \mathbf{v} && \text{Axiom 4 } (\mathbf{u} + \mathbf{0} = \mathbf{u})
\end{aligned}
$$
