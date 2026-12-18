---
id: "dm1-slides-himpunan-q09"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - himpunan"
paper_slug: "dm1-slides-himpunan"
question_number: 9
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "sets"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-slides-himpunan-q09.py"
source_files:
  - "md_01/slides/himpunan.pdf (p. 26)"
  - "md_01/slides/himpunan.pdf (p. 27)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The Pembahasan slide (p. 27) derives only the union. The intersection part is solved here by the same nesting argument."
---

## Problem

Untuk $k = 1, 2, 3, \ldots$, himpunan $A_k$ didefinisikan sebagai $\{k, k + 1, k + 2, k + 3, \ldots\}$

Tentukan:

$$\bigcup_{k=1}^{10000} A_k$$

dan

$$\bigcap_{k=1}^{10000} A_k$$

## Hint

Compare consecutive sets. Each $A_{k+1}$ is contained in $A_k$, so the family is a decreasing chain. The union of a chain is its largest member and the intersection is its smallest.

## Solution

Write out the first sets:
$$A_k = \{k, k+1, k+2, \ldots\}, \qquad A_{k+1} = \{k+1, k+2, \ldots\}.$$
Every element of $A_{k+1}$ also lies in $A_k$, which means $A_{k+1} \subseteq A_k$ for every $k$. The chain is decreasing.
$$A_1 \supseteq A_2 \supseteq A_3 \supseteq \cdots \supseteq A_{10000}.$$

**Union.** For a decreasing chain $A_k \cup A_{k+1} = A_k$. Applying this repeatedly,
$$\bigcup_{k=1}^{10000} A_k = A_1 \cup A_2 \cup \cdots \cup A_{10000} = A_1 = \boxed{\{1, 2, 3, \ldots\}}.$$
This matches the Pembahasan on slide 27.

**Intersection.** For a decreasing chain $A_k \cap A_{k+1} = A_{k+1}$. Applying this repeatedly,
$$\bigcap_{k=1}^{10000} A_k = A_1 \cap A_2 \cap \cdots \cap A_{10000} = A_{10000} = \boxed{\{10000, 10001, 10002, \ldots\}}.$$
The two answers differ sharply even though every $A_k$ is infinite.

## Rubric Notes

Slide 27 prints the official derivation for the union only: $A_{k+1} \subseteq A_k$, so $A_k \cup A_{k+1} = A_k$, and the union equals $A_1$. No official answer is printed for the intersection. Both results were checked on finite analogs in `pipeline/verify/dm1-slides-himpunan-q09.py`.
