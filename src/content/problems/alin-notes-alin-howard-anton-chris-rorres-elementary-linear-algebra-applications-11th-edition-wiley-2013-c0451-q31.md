---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q31.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

28. Show that if $A$ is an $n \times n$ matrix with complex entries, and if $\mathbf{u}$ and $\mathbf{v}$ are vectors in $\mathbb{C}^n$ that are expressed in column form, then
$$A\mathbf{u} \cdot \mathbf{v} = \mathbf{u} \cdot A^{*}\mathbf{v} \quad \text{and} \quad \mathbf{u} \cdot A\mathbf{v} = A^{*}\mathbf{u} \cdot \mathbf{v}.$$

## Hint

For column vectors, $\mathbf{u} \cdot \mathbf{v} = \mathbf{u}^{T}\overline{\mathbf{v}}$ and $A^{*} = \overline{A}^{T}$.

## Solution

Using $\mathbf{u} \cdot \mathbf{v} = \mathbf{u}^{T}\overline{\mathbf{v}}$ and $A^{*} = \overline{A}^{T}$,
$$A\mathbf{u} \cdot \mathbf{v} = (A\mathbf{u})^{T}\overline{\mathbf{v}} = \mathbf{u}^{T}A^{T}\overline{\mathbf{v}} = \mathbf{u}^{T}\overline{A^{*}\mathbf{v}} = \mathbf{u} \cdot A^{*}\mathbf{v}.$$
Similarly,
$$\mathbf{u} \cdot A\mathbf{v} = \mathbf{u}^{T}\overline{A\mathbf{v}} = \mathbf{u}^{T}\overline{A}\,\overline{\mathbf{v}} = (\overline{A}^{T}\mathbf{u})^{T}\overline{\mathbf{v}} = (A^{*}\mathbf{u})^{T}\overline{\mathbf{v}} = A^{*}\mathbf{u} \cdot \mathbf{v}.$$
