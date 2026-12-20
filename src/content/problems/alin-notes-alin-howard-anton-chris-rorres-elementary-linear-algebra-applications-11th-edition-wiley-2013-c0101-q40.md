---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.10 (Leontief Input-Output Models)"
paper_slug: "alin-anton-11e-es110"
question_number: 0
question_label: "TF(c)"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 115)"
rubric_files: []
has_diagram: false
---
## Problem

TF. In parts (a)-(e) determine whether the statement is true or false, and justify your answer.

(c) The rows of a consumption matrix represent the outputs in a sector of an economy.

## Hint

Look at what the entry $c_{ij}$ measures: the input from sector $i$ needed by sector $j$.

## Solution

**False.** The entries of a consumption matrix measure inputs: $c_{ij}$ is the dollar value of sector $i$'s output that sector $j$ needs to produce one dollar of output. Thus a column of $C$ describes the inputs required by one sector, and a row records the inputs required of one sector by the others, not the outputs produced in a sector.