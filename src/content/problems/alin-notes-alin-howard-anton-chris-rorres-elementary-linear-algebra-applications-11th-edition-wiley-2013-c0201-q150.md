---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 150
question_label: "TF(e)"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 221)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(e) determine whether the statement is true or false, and justify your answer.

(e) Every basis of $P_4$ contains at least one polynomial of degree 3 or less.

## Hint

Can all five basis polynomials have degree exactly 4?

## Solution

**False.** The five polynomials
$$x^4, \quad x^4 + 1, \quad x^4 + x, \quad x^4 + x^2, \quad x^4 + x^3$$
all have degree 4. Their differences give $1, x, x^2, x^3$, so they span $P_4$, and five spanning vectors in a 5-dimensional space form a basis. Hence a basis of $P_4$ can consist entirely of polynomials of degree 4.
