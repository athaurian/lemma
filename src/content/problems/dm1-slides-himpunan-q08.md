---
id: dm1-slides-himpunan-q08
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 1 - himpunan
paper_slug: dm1-slides-himpunan
question_number: 8
question_label: Latihan 1
points: null
language: id
topics:
- sets
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-slides-himpunan-q08.py
source_files:
- md_01/slides/himpunan.pdf (p. 25)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide exercise; no answers are printed in the deck.
duplicate_of: null
also_appeared_in:
- dm1-slides-himpunan-q06
- dm1-slides-himpunan-q02
---

## Problem

$U = \{a, b, c, d, e\}$, $A = \{a, b, c\}$, $B = \{b, c, d\}$, $C = \{b, c, e\}$.

- $A \cup B \cup C$
- $(A \cap B \cap C)^C$
- $(A - B) - C$
- $A - (B - C)$

## Hint

Work inside the universe $U$: the complement of $X$ is $U - X$. For the nested differences, evaluate the inner operation first and remember that subtraction is not associative.

## Solution

**$A \cup B \cup C$.** Collect every element that belongs to at least one of the three sets:
$$A \cup B \cup C = \boxed{\{a, b, c, d, e\}} = U.$$

**$(A \cap B \cap C)^C$.** The three sets share $b$ and $c$:
$$A \cap B \cap C = \{b, c\}, \qquad (A \cap B \cap C)^C = U - \{b, c\} = \boxed{\{a, d, e\}}.$$

**$(A - B) - C$.** First $A - B = \{a\}$, then $\{a\} - C = \boxed{\{a\}}$ since $a \notin C$.

**$A - (B - C)$.** First $B - C = \{d\}$, then $A - \{d\} = \boxed{\{a, b, c\}} = A$.

The last two results differ, $\{a\}$ versus $\{a, b, c\}$, which shows that set difference is not associative.

## Rubric Notes

No official answer key is printed for this exercise in the slide deck. The computations were checked with Python set operations in `pipeline/verify/dm1-slides-himpunan-q08.py`.
