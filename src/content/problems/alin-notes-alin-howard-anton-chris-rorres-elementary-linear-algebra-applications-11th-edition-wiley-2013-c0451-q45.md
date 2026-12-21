---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

42. Prove that if $\mathbf{u}$ is a nonzero vector in $\mathbb{C}^{n}$ that is expressed in column form, then $P = \mathbf{u}\mathbf{u}^{*}$ is Hermitian.

## Hint

Use $(AB)^{*} = B^{*}A^{*}$ and $(\mathbf{u}^{*})^{*} = \mathbf{u}$.

## Solution

Treating the column vector $\mathbf{u}$ as an $n \times 1$ matrix, $\mathbf{u}^{*}$ is a $1 \times n$ matrix and $P = \mathbf{u}\mathbf{u}^{*}$ is $n \times n$. By Theorem 7.5.1(e) and part (a),
$$P^{*} = (\mathbf{u}\mathbf{u}^{*})^{*} = (\mathbf{u}^{*})^{*}\mathbf{u}^{*} = \mathbf{u}\mathbf{u}^{*} = P.$$
Hence $P$ is Hermitian. (Its entries are $p_{ij} = u_i\overline{u_j}$, so indeed $p_{ji} = u_j\overline{u_i} = \overline{p_{ij}}$.)
