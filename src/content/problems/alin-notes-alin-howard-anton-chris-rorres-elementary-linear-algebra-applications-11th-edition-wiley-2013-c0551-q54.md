---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.7, Exercise Set 10.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es107"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q54.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 600 / book p. 586)"
rubric_files: []
has_diagram: false
---

## Problem

5. Three engineers, a civil engineer (CE), an electrical engineer (EE), and a mechanical engineer (ME), each have a consulting firm. The consulting they do is of a multidisciplinary nature, so they buy a portion of each others' services. For each \$1 of consulting the CE does, she buys \$.10 of the EE's services and \$.30 of the ME's services. For each \$1 of consulting the EE does, she buys \$.20 of the CE's services and \$.40 of the ME's services. And for each \$1 of consulting the ME does, she buys \$.30 of the CE's services and \$.40 of the EE's services. In a certain week the CE receives outside consulting orders of \$500, the EE receives outside consulting orders of \$700, and the ME receives outside consulting orders of \$600. What dollar amount of consulting does each engineer perform in that week?

## Hint

This is the open Leontief model $(I - C)x = d$, where the columns of $C$ describe what each engineer buys per dollar of output and $d$ is the outside demand.

## Solution

The consumption matrix and demand vector are
$$C = \begin{bmatrix} 0 & .20 & .30 \\ .10 & 0 & .40 \\ .30 & .40 & 0 \end{bmatrix}, \qquad d = \begin{bmatrix} 500 \\ 700 \\ 600 \end{bmatrix},$$
with rows and columns in the order CE, EE, ME (for example, column 1 says that for each \$1 of consulting the CE does she buys nothing from herself, \$.10 from the EE, and \$.30 from the ME). Solving $(I - C)x = d$,
$$x = (I - C)^{-1}d = \frac{1}{347}\begin{bmatrix} 436000 \\ 502500 \\ 540000 \end{bmatrix} \approx \begin{bmatrix} 1256.48 \\ 1448.13 \\ 1556.20 \end{bmatrix}.$$
So in that week the CE performs about \$1,256.48 of consulting, the EE about \$1,448.13, and the ME about \$1,556.20.
