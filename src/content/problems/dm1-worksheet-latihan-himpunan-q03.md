---
id: "dm1-worksheet-latihan-himpunan-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Himpunan (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-himpunan"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-himpunan-q03.py"
source_files:
  - "md_01/worksheets/latihan_himpunan.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No rubric or answer key exists for this worksheet. The intersection and symmetric difference were checked with SymPy."
  - "The worksheet prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Tentukan hasil dari

$$\bigcap_{i=1}^{\infty} A_i \oplus \bigcap_{i=1}^{\infty} A_i$$

jika $A_i = \{0, i\}$.

## Hint

Find the intersection of the family first: which elements lie in every $A_i = \{0, i\}$? Then recall that the symmetric difference of a set with itself is always empty.

## Solution

**The intersection.** For every $i \ge 1$ we have $0 \in A_i = \{0, i\}$, so $0 \in \bigcap_{i=1}^{\infty} A_i$. Take any $x \neq 0$. If $x$ is not a positive integer, then $x \notin A_1 = \{0, 1\}$. If $x$ is a positive integer, choose an index $i \ge 1$ with $i \neq x$, for example $i = x + 1$. Then $x \notin A_i$. In both cases $x$ is missing from at least one $A_i$, so

$$\bigcap_{i=1}^{\infty} A_i = \{0\}.$$

**The symmetric difference.** For every set $X$,

$$X \oplus X = (X - X) \cup (X - X) = \emptyset \cup \emptyset = \emptyset.$$

With $X = \{0\}$,

$$\bigcap_{i=1}^{\infty} A_i \oplus \bigcap_{i=1}^{\infty} A_i = \{0\} \oplus \{0\} = \boxed{\emptyset}.$$
