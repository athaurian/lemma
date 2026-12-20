---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q64.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

The numerical equation $a^2=1$ has exactly two solutions. Find at least eight solutions of the matrix equation $A^2=I_3$. [Hint: Look for solutions in which all entries off the main diagonal are zero.]

## Hint

Try diagonal matrices whose diagonal entries are $1$ or $-1$.

## Solution

Every diagonal matrix $D=\operatorname{diag}(d_1,d_2,d_3)$ with each $d_i\in\{1,-1\}$ satisfies $D^2=I_3$. The eight choices are
$$\operatorname{diag}(1,1,1),\ \operatorname{diag}(1,1,-1),\ \operatorname{diag}(1,-1,1),\ \operatorname{diag}(-1,1,1),$$
$$\operatorname{diag}(1,-1,-1),\ \operatorname{diag}(-1,1,-1),\ \operatorname{diag}(-1,-1,1),\ \operatorname{diag}(-1,-1,-1).$$
