---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q439"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 26
question_label: "11.4 Exercise 26"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 587)"
rubric_files: []
has_diagram: false
---

## Problem

26. The formula for the volume of a parallelepiped derived in Example 4 should not depend on the choice of which one of the three vectors we call $\mathbf{a}$, which one we call $\mathbf{b}$, and which one we call $\mathbf{c}$. Use this result to explain why $|\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})| = |\mathbf{b}\cdot(\mathbf{c}\times\mathbf{a})| = |\mathbf{c}\cdot(\mathbf{a}\times\mathbf{b})|$.

## Hint

The scalar triple product changes sign under an odd permutation of its factors.

## Solution

The scalar triple product satisfies

$$\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}) = \mathbf{b}\cdot(\mathbf{c}\times\mathbf{a}) = \mathbf{c}\cdot(\mathbf{a}\times\mathbf{b})$$

because these are cyclic permutations of the same determinant with rows $\mathbf{a}$, $\mathbf{b}$, $\mathbf{c}$, and a cyclic permutation leaves a determinant unchanged. Swapping two vectors changes the sign, for example $\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}) = -\mathbf{a}\cdot(\mathbf{c}\times\mathbf{b})$. Since the volume is $|{\cdot}|$, the sign is irrelevant and every ordering gives $|\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})|$, as it must, because the parallelepiped is the same solid whichever pair of edges is chosen as the base.
