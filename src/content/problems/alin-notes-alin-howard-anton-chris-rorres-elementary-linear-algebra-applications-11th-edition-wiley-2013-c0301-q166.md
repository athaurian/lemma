---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q166"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 339 / book p. 325)"
rubric_files: []
has_diagram: false
---

## Problem

32. Prove Theorem 5.3.2.

## Hint

Theorem 5.3.2 states $\overline{\overline{A}} = A$, $\overline{A^T} = (\overline{A})^T$, and $\overline{AB} = \overline{A}\,\overline{B}$. Work entrywise and use the conjugate rules for complex numbers.

## Solution

Let $A = [a_{ij}]$ be an $m \times k$ complex matrix and $B = [b_{ij}]$ a $k \times n$ complex matrix.

(a) For every entry, $\overline{\overline{a_{ij}}} = a_{ij}$, so $\overline{\overline{A}} = A$.

(b) The $(i,j)$-entry of $A^T$ is $a_{ji}$, so the $(i,j)$-entry of $\overline{A^T}$ is $\overline{a_{ji}}$. The $(i,j)$-entry of $\overline{A}$ is $\overline{a_{ij}}$, so the $(i,j)$-entry of $(\overline{A})^T$ is also $\overline{a_{ji}}$. Hence $\overline{A^T} = (\overline{A})^T$.

(c) The $(i,j)$-entry of $AB$ is $\sum_{s=1}^{k} a_{is}b_{sj}$, so

$$\left(\overline{AB}\right)_{ij} = \sum_{s=1}^{k} \overline{a_{is}b_{sj}} = \sum_{s=1}^{k} \overline{a_{is}}\,\overline{b_{sj}} = \left(\overline{A}\,\overline{B}\right)_{ij}.$$

Hence $\overline{AB} = \overline{A}\,\overline{B}$.
