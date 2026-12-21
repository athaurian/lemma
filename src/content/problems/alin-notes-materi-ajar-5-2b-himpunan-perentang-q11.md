---
id: "alin-notes-materi-ajar-5-2b-himpunan-perentang-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2b Himpunan Perentang"
paper_slug: "alin-notes-materi-ajar-5-2b-himpunan-perentang"
question_number: 11
question_label: "P2"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2b-himpunan-perentang-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2b himpunan perentang.pdf (p. 22)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Item 4 is printed as {2, x, x^2 1+x^2} without a comma; it is read as {2, x, x^2, 1+x^2}."
  - "The handwritten note under item 3 says tidak, karena bergantung linear walaupun merentang, which describes item 4; the printed key says 3 ya, which is correct."
---

## Problem

$P^2$

**1.** Apakah $\{x, x^2\}$ basis $P^2$?

**2.** Apakah $\{x, 1 + x^2\}$ basis $P^2$?

**3.** Apakah $\{2, x, x^2\}$ basis $P^2$?

**4.** Apakah $\{2, x, x^2\ 1+x^2\}$ basis $P^2$?

## Hint

Since $P^2$ has dimension 3, a basis of it has exactly three vectors. A set is a basis when it is both linearly independent and spanning.

## Solution

$P^2$ is the space of polynomials of degree at most 2, with dimension 3.

**1.** No. $\operatorname{Span}\{x, x^2\} = \{ax + bx^2\}$, which contains no nonzero constant, so $1$ is not in the span. The set is independent but does not span.

**2.** No. The two vectors are independent, but two vectors cannot span a 3-dimensional space. Concretely, $1$ is not of the form $ax + b(1+x^2)$, which would require $b = 1$ for the constant term and $b = 0$ for the $x^2$ term.

**3.** Yes. The three polynomials $2$, $x$, $x^2$ are independent (their coefficient vectors $(1,0,0)$, $(0,1,0)$, $(0,0,1)$ form the identity matrix), and three independent vectors in a 3-dimensional space span it.

**4.** No. The set contains the basis of item 3, so it spans $P^2$, but it has four vectors in a 3-dimensional space, which makes it linearly dependent. For example $1 + x^2 = \frac{1}{2}\cdot 2 + x^2$.

The printed key is "Jawab: 1, 2, 4 bukan. 3 ya", which matches these answers. The handwritten annotations add "bukan, karena himpunan tidak merentang $P^2$" under item 1 and "tidak merentang" under item 2. The annotation under item 3, "tidak, karena bergantung linear walaupun merentang", fits item 4 instead.
