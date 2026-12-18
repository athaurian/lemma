---
id: "dm1-slides-himpunan-q07"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - himpunan"
paper_slug: "dm1-slides-himpunan"
question_number: 7
question_label: "Slide 22"
points: null
language: "id"
topics:
  - "sets"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-himpunan-q07.py"
source_files:
  - "md_01/slides/himpunan.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The symmetric-difference operator is a private-use glyph in the PDF text layer; it is transcribed as ⊕, the notation used by the printed definition (A - B) ∪ (B - A)."
  - "The slide also carries a generic Venn diagram illustration with labels U, A, B and no problem data, so it is not reproduced."
---

## Problem

Symmetric difference dari himpunan $A$ dan $B$, dinotasikan dengan $A \oplus B$ adalah $(A - B) \cup (B - A)$

Contoh:

$U = \{0,1,2,3,4,5,6,7,8,9,10\}$

$A = \{1,2,3,4,5\}$  $B = \{4,5,6,7,8\}$

$A \oplus B = \ldots$

## Hint

Use the printed definition: collect the elements that lie in exactly one of $A$ and $B$, that is $(A - B) \cup (B - A)$.

## Solution

Compute the two differences separately:
$$A - B = \{1, 2, 3\}, \qquad B - A = \{6, 7, 8\}.$$
Their union is the symmetric difference:
$$A \oplus B = (A - B) \cup (B - A) = \boxed{\{1, 2, 3, 6, 7, 8\}}.$$
Equivalently, $A \oplus B = (A \cup B) - (A \cap B)$ with $A \cup B = \{1, 2, 3, 4, 5, 6, 7, 8\}$ and $A \cap B = \{4, 5\}$, which removes the shared elements $4$ and $5$ and produces the same set. The universe $U$ is not needed for the computation.
