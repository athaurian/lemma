---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q168"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 168
question_label: "16"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q168.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 228)"
rubric_files: []
has_diagram: false
---

## Problem

The vectors $\mathbf{v}_1 = (1, 0, 0, 0)$ and $\mathbf{v}_2 = (1, 1, 0, 0)$ are linearly independent. Enlarge $\{\mathbf{v}_1, \mathbf{v}_2\}$ to a basis for $\mathbb{R}^4$.

## Hint

Add $\mathbf{e}_3$ and $\mathbf{e}_4$.

## Solution

Add $\mathbf{e}_3 = (0, 0, 1, 0)$ and $\mathbf{e}_4 = (0, 0, 0, 1)$. The four vectors
$$(1, 0, 0, 0), \quad (1, 1, 0, 0), \quad (0, 0, 1, 0), \quad (0, 0, 0, 1)$$
form a triangular matrix with nonzero diagonal entries, so they are linearly independent and form a basis for $\mathbb{R}^4$.
