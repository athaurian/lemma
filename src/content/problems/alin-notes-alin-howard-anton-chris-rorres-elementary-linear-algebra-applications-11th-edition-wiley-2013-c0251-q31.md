---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 31
question_label: "4.7 Exercise T2"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q31.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 262 / book p. 248)"
rubric_files: []
references:
  - kind: "problem"
    label: "Exercise T1"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q30"
has_diagram: false
has_illegible: false
---

## Problem

Find a basis for the row space of the matrix $A$ in Exercise T1 that consists of row vectors of $A$.

## Hint

Keep the rows of $A$ that are pivot rows of the echelon form.

## Solution

For the matrix $A$ of Exercise T1, the rank is 3 and the first three rows are linearly independent:

$$(2, 6, 0, 8, 4, 12, 4), \quad (3, 9, -2, 8, 6, 18, 6), \quad (3, 9, -7, -2, 6, -3, -1).$$

They span the row space, so they form a basis consisting of row vectors of $A$.
