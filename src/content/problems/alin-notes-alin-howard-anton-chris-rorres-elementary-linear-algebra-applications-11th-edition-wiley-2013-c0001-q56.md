---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q56.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 38 / book p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

What condition, if any, must $a$, $b$, and $c$ satisfy for the linear system to be consistent?

$$\begin{aligned} x + 3y + z &= a \\ -x - 2y + z &= b \\ 3x + 7y - z &= c \end{aligned}$$

## Hint

Express the third coefficient row through the first two rows and apply the same combination to the constants.

## Solution

The coefficient row of the third equation is the first row minus twice the second:
$$(1, 3, 1) - 2(-1, -2, 1) = (3, 7, -1).$$
Hence the system is consistent exactly when
$$c = a - 2b,$$
and then the third equation is a consequence of the first two.