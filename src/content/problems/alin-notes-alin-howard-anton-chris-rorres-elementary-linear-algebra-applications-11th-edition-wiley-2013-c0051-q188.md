---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q188"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 87 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $A$ is a symmetric $n\times n$ matrix and $B$ is any $n\times m$ matrix, then the following products are symmetric:
$$B^TB,\quad BB^T,\quad B^TAB$$

## Hint

Use $(XY)^T=Y^TX^T$ and $A^T=A$.

## Solution

$$(B^TB)^T=B^T(B^T)^T=B^TB,$$
$$(BB^T)^T=(B^T)^TB^T=BB^T,$$
$$(B^TAB)^T=B^TA^T(B^T)^T=B^TAB,$$
where the last equality uses $A^T=A$. Hence all three products are symmetric.
