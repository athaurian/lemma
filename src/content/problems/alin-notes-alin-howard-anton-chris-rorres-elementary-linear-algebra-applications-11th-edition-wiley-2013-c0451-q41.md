---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 38
question_label: "38"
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

38. Prove that each entry on the main diagonal of a skew-Hermitian matrix is either zero or a pure imaginary number.

## Hint

A skew-Hermitian matrix satisfies $A^{*} = -A$. Look at what this says for a diagonal entry $a_{ii}$.

## Solution

If $A$ is skew-Hermitian, then $A^{*} = -A$, so for every entry $a_{ij}$ we have $\overline{a_{ji}} = -a_{ij}$. For a diagonal entry $i = j$ this reads
$$\overline{a_{ii}} = -a_{ii}.$$
Write $a_{ii} = x+iy$ with $x, y$ real. Then $\overline{a_{ii}} = x-iy$ and $-a_{ii} = -x-iy$, so $x-iy = -x-iy$, hence $2x = 0$ and $x = 0$. Therefore $a_{ii} = iy$ is either zero (when $y = 0$) or a pure imaginary number.
